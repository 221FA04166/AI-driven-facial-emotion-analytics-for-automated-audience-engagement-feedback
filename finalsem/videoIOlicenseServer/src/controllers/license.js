const licenceService = require('../services/licenseService')
const { validationResult } = require('express-validator');

const createOrgLicense = async (req,res) => {
    try {
        
        const checkUserRole = await licenceService.checkUserRole(req.user.role)
        
        if(!checkUserRole ||!checkUserRole.granted){
            throw new Error()
        }

        const license = await licenceService.createLicense(req.body)
        if(!license){
            throw new Error()
        }
        res.status(200).send(license)    
    } catch (error) {
        console.log(error);
        res.send(error)
    } 
}

const viewOrgLicense = async ( req,res ) => {
 
    errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const license = await licenceService.viewLicense(req.params.id)

        if(!license){
            throw new Error()
        }

        res.status(200).send(license)    
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const updateOrgLicense = async (req,res) => {
    try {
        const checkUserRole = await licenceService.checkUserRole(req.user.role)
        
        if(!checkUserRole ||!checkUserRole.granted){
            throw new Error() 
        }
        const license = await licenceService.updateLicense(req.params.id,req.body)
        if(!license){
            throw new Error()
        }
        res.status(200).send(license)    
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const deleteOrgLicense = async (req,res) => {
    try {
        const checkUserRole = await licenceService.checkUserRole(req.user.role)
        
        if(!checkUserRole ||!checkUserRole.granted){
            throw new Error()            
        }
        
        const license = await licenceService.deleteLicense(req.params.id)
        if(!license){
            throw new Error()
        }
        res.status(200).send(license)    
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}


module.exports = {
    createOrgLicense,
    viewOrgLicense,
    updateOrgLicense,
    deleteOrgLicense
}