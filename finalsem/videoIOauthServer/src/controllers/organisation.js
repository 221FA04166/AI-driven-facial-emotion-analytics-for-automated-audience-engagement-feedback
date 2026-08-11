const orgService = require("../services/organisationService")

const createOrganisation = async (req, res) => {

    try {
        let org = await orgService.createOrganisation(req,req.body)
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const modifyOrganisationByOrgId = async (req, res) => {

    try {
        let org = await orgService.updateOrganisationByOrgId({org_id : req.params.id},req.body)
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const searchOrganisationById = async (req, res) => {

    try {
        let org = await orgService.findOrganisationById(req.params.id)
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const searchOrganisationByOrgId =async (req, res) => {

    try {
        let org = await orgService.findOrganisationByOrgId(req.params.org_id)
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const fetchAllOrganisations = async (req, res) => {

    try {
        let org = await orgService.findAllOrganisations()
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const removeOrganisationByOrgId = async (req, res) => {

    try {
        let org = await orgService.deleteOrganisationByOrgId({org_id : req.params.id})
        if(!org){
            throw new Error()
        }
        res.send(org)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const updateOrgSecretToken = async (req,res) => {

    let id = req.params.org_id;
    let client_id = req.params.client_id;
    try {
        
        let org = await orgService.updateSecretToken(id, client_id);
        if(!org) throw new Error();
        res.status(200).send({
            status: 200,
            message: "Secret token updated successfully!",
            org
        })

    } catch (error) {
        console.log(error);
        res.status(400).send({
            status: 400,
            message: error.message
        })
    }
}


module.exports = {
    createOrganisation,
    modifyOrganisationByOrgId,
    searchOrganisationById,
    fetchAllOrganisations,
    removeOrganisationByOrgId,
    searchOrganisationByOrgId,
    updateOrgSecretToken
}