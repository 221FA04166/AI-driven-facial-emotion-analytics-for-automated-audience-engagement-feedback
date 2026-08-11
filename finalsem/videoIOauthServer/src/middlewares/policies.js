const validate =async (req, res, next) => {
    try {
        
        if(!req.session.user) {
            throw new Error("Session doesn't exist!")
        } 

        req.user = req.session.user;
        console.log(req.user);
        next();

    } catch (error) {
        res.status(401).send({"error" :"Authentication failed!"})
    }
}

module.exports = {
    validate
}
