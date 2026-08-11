const express = require('express')
const router = express.Router();
const { authenticate } = require('../controllers/auth')
const { body } = require('express-validator');


router.post('/auth/login',[
    body('email').isEmail().optional(),
    body('username').not().isEmpty().trim().unescape().optional(),
    body('password').not().isEmpty()
], authenticate)


module.exports = router