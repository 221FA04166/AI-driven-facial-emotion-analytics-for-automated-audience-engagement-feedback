const User = require('../models/user')

const validate =async (req, res, next) => {
    try {
        
        const user = await User.findOne({
            "_id": req.session.user._id
        })

        if(!user) {
            throw new Error()
        } 

        req.user = user;
        
        next();

    } catch (error) {
        res.status(401).send({"error" :"Authentication failed!"})
    }
}

module.exports = {
    validate
}
