const User = require('../models/users')
const Session = require('../models/session')
const rolesService = require('./rolesService')
const orgService = require('./organisationService')
const generalService = require('./generalService')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config')
const _ = require('lodash');

// Login
const authenticateUser = async function (req, userData, password) {

    let user = await User.findOne(userData)
    console.log('log 15',user);
    if (!user) {
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password);
    console.log('log 24',isPasswordMatched);
    if (!isPasswordMatched) {
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

    let getUserRole = await User.findOne({ _id: user._id }).populate('role').where('type');

    if(getUserRole.role.type === 'root' || 'user' ){
        

        let session = await Session.find({
            user_id: user._id
        })

        let activeSession = [];

        session.map(active => {
            if (active.ended_time.getTime() > new Date(Date.now()).getTime()) {
                activeSession.push(active)
            }
        })
        

        if (activeSession.length) {
            return Promise.reject({
                status: 403,
                message: "Multiple logined denied! click on redirect for logout from all devices.",
                redirect: `${config.authHost}/user/logoutFromAllDevice/${user._id}`
            })
        } else if (!user.status) {
            return Promise.reject({
                status: 401,
                message: 'Authentication failed!'
            })
        }

        

        user.online = true;
        req.session.online = true;
        req.session.user = user

        var hour = 3600000
        req.session.cookie.expires = new Date(Date.now() + hour)
        req.session.cookie.maxAge = hour

        let user_session = await Session.create({
            session_id: req.session.id,
            user_id: user._id,
            organization: user.organization
        })

        await user.save();

        return {
            status: 200,
            message: 'login successful!',
            data: user,
            session: user_session
        }
            
       
    }else{
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

}

// Add User
const createUser = async (user, userData, req) => {

    let newUser, data;

    let getUserRole = await User.findOne({ _id: user._id }).populate('role').where('type');
    console.log(getUserRole);

   
    if (getUserRole.role.type === "root") {
        switch (userData.role.type) {
            case "root":
                userData['role'] = await rolesService.createRole({
                            "name": userData.role.name,
                            "type": "root"
                        }
                
                )
                userData['status'] = true;
                newUser = await User.create(userData);
                data = {
                        email: userData.email,
                        role: userData.role.type,
                        password: userData.password,
                        organization: "COVNIA-IO CS"
                }
                break;
            case "user":
                userData['role'] = await rolesService.createRole({
                    "name": userData.role.name,
                    "type": "user"
                }
        
                )
                userData['status'] = true;
                newUser = await User.create(userData);
                data = {
                        email: userData.email,
                        role: userData.role.type,
                        password: userData.password,
                        organization: userData.organization
                }
                break;
            
        }        
    } else {
        return Promise.reject({
            status: 406,
            message: "Unauthenticated user!"
        });
    }

    if (!newUser) {
        return Promise.reject({
            status: 406,
            message: "Error while adding user!"
        });
    }

    //send notification to new user    
    // let mailInfo = await generalService.registrationAlert(data, req)


    return {
        status: 200,
        newUser
        // mailInfo
    }

}

function generatePassword(length) {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

// resetPassword 
const resetPassword = async (userDetails,req) => {

    const user = await User.findOne(userDetails);

    if (!user) {
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

    let pwd = generatePassword(10);
    user.password = pwd

    await user.save()

    //send notification
    // const mailInfo = await generalService.forgotPasswordAlert({
    //     email: user.email,
    //     password: pwd
    // }, req);

    return { 
        status: 200,
        message: "Password has sent to registered email!",
        // mailInfo 
    }

}

// Change password
const changePassword = async (userDetails, passwords) => {
    const user = await User.findOne(userDetails);
    if (!user) {
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

    const isPasswordMatched = await bcrypt.compare(passwords.oldPassword, user.password);

    if (!isPasswordMatched) {
        return Promise.reject({
            status: 401,
            message: 'Authentication failed!'
        })
    }

    user.password = passwords.newPassword;
    await user.save();
    return user;
}

// find user by id
const findUserById = async (id) => {
    const user = await User.findOne(id)
    if (!user) return Promise.reject({ status: 404, message: 'User not found!' })
    return user;
}

// Update user
const updateUser = async (id, data) => {
    const allowedUpdates = ['status', 'first_name', 'last_name',
        'online','known_language', 'primary_language', 'mobile', 'role', 'email'
    ]
    const updates = Object.keys(data)
    const isValidOperation = updates.every(update => allowedUpdates.includes(update))

    let user = await findUserById(id)

    if (!isValidOperation) {
        return Promise.reject({
            status: 400,
            message: "Error: Invalid update!"
        })
    }

    updates.forEach((update) => {
        user[update] = data[update]
    })
    await user.save()

    return {
        status: 200,
        message: "User updated successfully!",
        data: user
    };
}

// Deactivate User
const deactivateUserById = async (id) => {
    const user = await User.findByIdAndUpdate(id, { status: false })
    if (!user) return Promise.reject({ status: 404, message: "User not found!" })
    return { status: 200, message: "User deactivated successfully!" }
}

const activateUserById = async (id) => {
    const user = await User.findByIdAndUpdate(id, { status: true })
    if (!user) return Promise.reject({ status: 404, message: "User not found!" })
    return { status: 200, message: "User activated successfully!" }
}

// Delete user
const deleteUserById = async (id) => {
    const user = await User.findByIdAndDelete(id)
    if (!user) return Promise.reject({ status: 404, message: "User not found!" })
    return { status: 200, message: "User deleted successfully" }
}


module.exports = {
    authenticateUser,
    createUser,
    resetPassword,
    changePassword,
    updateUser,
    findUserById,
    deleteUserById,
    deactivateUserById,
    activateUserById
}