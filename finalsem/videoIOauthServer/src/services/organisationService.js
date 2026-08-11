const Organization = require("../models/organisation")
const Owner = require("../models/owner")
const generalService = require('./generalService')
const jwt = require('jsonwebtoken');
const config = require('../config')
const org_settings_service = require("./orgSettingsService")
const { v4: uuidv4 } = require('uuid');
const generate = require('nanoid-generate');
const randomString = require('randomstring');

const createOrganisation = async (req ,orgDetails) => {

    orgDetails.org_id = 'ORG-'+orgDetails.name.trim("")+ generate.numbers(6);
    orgDetails.active = true;
    orgDetails.client_id = uuidv4()
    orgDetails.client_secrect = uuidv4()

    let orgOwner = await Owner.create(orgDetails.owner_details)

    if(!orgOwner){
        return Promise.reject({
            status: 400,
            message: "Error: error while creating the organization's owner profile!"
        })
    }
   
    orgDetails.owner_details = orgOwner;

    orgDetails.org_settings = await org_settings_service.createOrganizationSettings({
        allowed_domains: orgDetails.allowed_domains
    })

    if(!orgDetails.org_settings) {
        return Promise.reject({
            status: 400,
            message: "Error: error while creating the organization's setting!"
        })
    
    }

    const organization = await Organization.create(orgDetails);
  
    if(!organization){
        
        //delete the org_settings
        
        return Promise.reject({
            status: 400,
            message: "Error: error while creating the organisation!"
        })
    } 
    let licenseFields ;
    if(orgDetails.license_details){
        licenseFields = {
            organization: organization._id,
            type: orgDetails.license_details.type,
            modules: orgDetails.license_details.modules
        }
    }else{
        licenseFields = {
            organization: organization._id 
        }
    }

    let lic = await generalService.createOrgLicense(licenseFields, req)
    
    if(!lic) {
    
        //delete the org_settings and organization also
        deleteOrganisationByOrgId({_id : organization._id})

        return Promise.reject({
            status: 400,
            message: "Error: error while creating the organisation's license!"
        })
    
    }
    
    let updateOrgLicense = await Organization.findByIdAndUpdate({_id: organization._id},{ license: lic})
    let updateOrgSetting = await org_settings_service.updateOrganisationSettingsById(orgDetails.org_settings._id,{ organization: organization._id})
    
    if(!updateOrgLicense || !updateOrgSetting) {


        //delete the org_settings, organization and license

        return Promise.reject({
            status: 500,
            message: "Error: Internal Intregation Error!"
        })
    } 
    

    return organization;
}

const findOrganisationById = async id => {
    let organization = await Organization.findById(id);

    if(!organization) return Promise.reject({
        status: 404,
        message: "Error: Organisation not found!"
    })

    return organization;
}


const findOrganisationByOrgId = async org_id => {
    let org = await Organization.findOne({org_id})

    if(!org) return Promise.reject({
        status: 404,
        message: "Error: Organisation not found!"
    })

    return org;
}

const findAllOrganisations = async () => {

    let organization = await Organization.find();

    if(!organization) return Promise.reject({
        status: 404,
        message: "Error: Organisation not found!"
    })

    return organization;
}

const updateOrganisationByOrgId = async (id,data) => {

    let allowedUpdates = ['active', 'name']
    const updates = Object.keys(data)
    const isValidOperation = updates.every( update => allowedUpdates.includes(update))

    if(!isValidOperation){
        return Promise.reject({
            status : 400,
            message : "Error: Invalid update!"
        })
    }

    let org = await Organization.findOne(id);

    if(!org) return Promise.reject({
        status:404,
        message: "Error: Organisation not found!"
    })
    
    updates.forEach((update) => {
        org[update] = data[update]    
    })
    await org.save()
    

    return {
        status: 200,
        message: "Organisation updated successfully!",
        data: org
    };

}

const deleteOrganisationByOrgId = async (id) => {
    
    let org = await Organization.findOneAndDelete(id)
    if(!org) return Promise.reject({
        status:404,
        message: "Error: Organisation not found!"
    })

    return {
        status: 200,
        message: "Organisation deleted successfully!"
    }
}

const updateSecretToken = async (id, client_id) => {
    
    let gentoken = jwt.sign({
        org_id: id,
        client_id: client_id
        }, config.secret
    )

    let updateOrg = await Organization.findOneAndUpdate({
        org_id: id, client_id: client_id
    },{
        client_secrect: gentoken
    })

    if(!updateOrg) Promise.reject({
        status:404,
        message: "Error: Organisation not found!"
    })

    return updateOrg;
}

module.exports = {
    createOrganisation,
    findOrganisationById,
    findAllOrganisations,
    updateOrganisationByOrgId,
    deleteOrganisationByOrgId,
    findOrganisationByOrgId,
    updateSecretToken
}