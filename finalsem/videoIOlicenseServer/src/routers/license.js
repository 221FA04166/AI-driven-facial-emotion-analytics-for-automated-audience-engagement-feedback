const express = require('express')
const router = express.Router();
const {validate} = require('../middlewares/policies')
const { param } = require('express-validator');
const { createOrgLicense,viewOrgLicense,updateOrgLicense,deleteOrgLicense } = require('../controllers/license')

router.post('/license/create', validate, createOrgLicense)
    .get('/license/view/:id',
    [   param('id').notEmpty().isMongoId()  ], viewOrgLicense)
    .put('/license/update/:id', validate, updateOrgLicense)
    .delete('/license/delete/:id', validate, deleteOrgLicense)

module.exports = router