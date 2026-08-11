const express = require('express')
const router = express.Router();
const { validate } = require('../middlewares/policies');
const { createUser,changePassword,forgotPassword,updateUserById,
    deleteUser,logout,findUserByDept,findUserByOrganization,fetchUsersByRole,
    deactivateUserById,activateUser,logoutFromAllDevice } = require('../controllers/user')

router.post('/user/create', validate ,createUser)
    .post('/user/forgotPassword', forgotPassword)
    .post('/user/changePassword', validate, changePassword)
    .put('/user/update/:id', validate, updateUserById)
    .delete('/user/delete/:id', validate, deleteUser)
    .patch('/user/deactivateUser/:id', validate, deactivateUserById)
    .patch('/user/activateUser/:id', validate, activateUser)
    .post('/user/logout', validate ,logout)
    .get('/user/logoutFromAllDevice/:id',logoutFromAllDevice)
    
module.exports = router