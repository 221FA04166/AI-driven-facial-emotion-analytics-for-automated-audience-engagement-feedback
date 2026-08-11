const userService = require('../services/userService')
const Session = require('../models/session');
const User = require('../models/users')

const createUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.user, req.body, req)
        console.log(user);
        if(!user) {
            throw new Error()
        }
        res.status(200).send(user)
    } catch (error) {
        console.log('log 11',error);
        res.status(400).send({
            message: "Error while creating user!",
            error
        })
        
    }

}

const updateUserById = async (req, res) => {
    try {
        let id = { _id: req.params.id }
        const user = await userService.updateUser(id, req.body)
        if(!user) {
            throw new Error()
        }
        res.send(user)
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const findUserByDept = async (req, res) => {
    try {
        const users = await userService.findUsersByDepartment(req.params.id)
        if(!users) {
            throw new Error()
        }
        return res.status(200).send(users)
    } catch (error) {
        console.log(error);
        res.status(400).send(error);
    }
}

const findUserByOrganization = async (req, res) => {
    try {
        const users = await userService.findAllUsersByOrgId(req.params.id)
        if(!users) {
            throw new Error()
        }
        res.send(users)
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const deleteUser = async (req, res) => {
    try {
        let id = { _id: req.params.id }
        const user = await userService.deleteUserById(id)
        if(!user) {
            throw new Error()
        }
        res.send(user)
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const deactivateUserById = async (req, res) => {
    try {
        let id = { _id: req.params.id }
        const user = await userService.deactivateUserById(id)
        if(!user) {
            throw new Error()
        }
        res.send(user)
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const activateUser = async (req, res) => {
    try {
        let id = { _id: req.params.id }
        const user = await userService.activateUserById(id)
        if(!user) {
            throw new Error()
        }
        res.send(user)
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const changePassword = async (req, res) => {
    try {
        let userData = {
            $or: [{
                email: req.body.email
            }, {
                username: req.body.username
            }]
        }
        let passwords = {
            oldPassword: req.body.oldPassword,
            newPassword: req.body.newPassword
        }

        let status = await userService.changePassword(userData, passwords);
        if(!status) {
            throw new Error()
        }
        res.send({ status: 200, message: "Password has been changed successfully!" });
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

const forgotPassword = async (req, res) => {
    try {
        var userData = {
            $or: [{
                email: req.body.email
            }, {
                username: req.body.username
            }]
        }

        let msg = await userService.resetPassword(userData,req)
        if(!msg) {
            throw new Error()
        }
        res.send(msg)

    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const logout = async (req, res) => {
    try {
        let user = req.user
        user.online = false;
        let session = await Session.findOneAndUpdate({ session_id: req.session.id },
            {
                ended_time: new Date(Date.now())
            }
        )

        if(!session) {
            throw new Error()
        }

        let status = await User.findOneAndUpdate({ _id: user._id}, user)
        if(!status) {
            throw new Error()
        }
        req.session.destroy()
        res.send({
            status: 200,
            message: "Logout sucesfully!"
        })
    } catch (error) {
        console.log(error);
        res.status(400).send("Error: unable to process your request!")
    }
}

//fetch all users by role
const fetchUsersByRole = async (req, res) => {
    try {
        const userList = await userService.findUsersByRole(req.params.role);
        if(!userList){
            throw new Error()
        }
        res.status(200).send(userList);
    } catch (error) {
        console.log(error);
        res.status(400).send(error)
    }
}

const logoutFromAllDevice = async (req, res) => {
    try {

        let session = await Session.find({
            user_id: req.params.id
        })

        console.log(session);
        
        session.map(async active => {
            if (active.ended_time.getTime() > new Date(Date.now()).getTime()) {
                active.ended_time = new Date(Date.now())
                await active.save()
            }
            
        })

    
        if(!session.length ){
            res.status(404).send({ mesaage: "Invalid details!"}) 
        }else if(!req.session.online){
            res.status(404).send({ mesaage: "Invalid details!"}) 
        }
        req.session.destroy()
        res.status(200).send({
            message: "You are logout sucessfully from every device!"
        })
        
    } catch (error) {
        console.log(error);
        res.status(400).send(error)
    }
}


module.exports = {
    createUser,
    changePassword,
    forgotPassword,
    updateUserById,
    deleteUser,
    findUserByDept,
    findUserByOrganization,
    deactivateUserById,
    activateUser,
    logout,
    fetchUsersByRole,
    logoutFromAllDevice

}