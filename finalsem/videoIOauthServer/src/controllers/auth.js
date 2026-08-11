const userService = require('../services/userService')
const { validationResult } = require('express-validator');
let errors;

const authenticate = async (req, res) => {
    
    if (req.body.email && req.body.username) {
        delete req.body.username
    } 
    // else if (!req.body.email && !req.body.username) {
    //     return res.status(400).json({ errors: "Invalid Username or Email Parameters!" });
    // }

    errors = validationResult(req);
    
    console.log(errors);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    var userData = {
        $or: [{
            email: req.body.email
        }, {
            username: req.body.username
        }]
    }

    try {

        const userAccount = await userService.authenticateUser(req, userData, req.body.password);

        if(!userAccount){
            throw new Error()
        }
        res.status(userAccount.status).send(userAccount)

    } catch (error) {
        console.log(error);
        res.send({
            status: 400,
            error: error
        })

    }
}



module.exports = {
    authenticate
}