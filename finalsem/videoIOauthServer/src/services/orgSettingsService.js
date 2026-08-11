const Org_settings = require("../models/org_settings")

const createOrganizationSettings = async (orgData) => {

    let org_setting = await Org_settings.create(orgData);
    
    if(!org_setting) return Promise.reject("Couldn't create organization settings!'")

    return org_setting;
}

const updateOrganisationSettingsById = async (id, orgData) => {

    let org_setting = await Org_settings.findByIdAndUpdate({_id: id},orgData)
    
    if(!org_setting) return Promise.reject("Couldn't update organization settings!'")

    return org_setting;
}


module.exports = {createOrganizationSettings, updateOrganisationSettingsById}