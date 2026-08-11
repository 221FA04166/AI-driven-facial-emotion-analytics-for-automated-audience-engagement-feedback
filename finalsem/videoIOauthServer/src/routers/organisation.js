const express = require('express')
const router = express.Router();
const { validate } = require('../middlewares/policies');

const { 
    createOrganisation,
    modifyOrganisationByOrgId, 
    searchOrganisationById, 
    fetchAllOrganisations,
    removeOrganisationByOrgId,
    searchOrganisationByOrgId,
    updateOrgSecretToken
    
} = require("../controllers/organisation")

router.post('/organisation/create', validate, createOrganisation)
    .patch('/organisation/modifyByOrgId/:id', validate, modifyOrganisationByOrgId)
    .get('/organisation/findOrganisationsById/:id', validate ,searchOrganisationById)
    .get('/organisation/fetchAllOrganisations',  validate ,fetchAllOrganisations)
    .delete('/organisation/removeOrganisationByOrgId/:id', validate ,removeOrganisationByOrgId)
    .get('/organisation/searchOrganisationByOrgId/:org_id', validate ,searchOrganisationByOrgId)
    .patch('/organisation/updateSecretToken/:org_id/:client_id', validate, updateOrgSecretToken)

module.exports = router

