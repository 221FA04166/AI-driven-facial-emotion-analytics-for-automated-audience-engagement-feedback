const Roles = require("../models/roles")

const createRole = async (data)=> {

    let role = await Roles.create(data)

    if(!role) return Promise.reject({
        status: 400,
        message: "Error: error while creating role!"
    })

    return role;
}

const findRole = async (data)=> {

    let role = await Roles.findById(data)

    if(!role) return Promise.reject({
        status:404,
        message: "Error: No role found!"
    })

    return role;
}

const updateRole = async (id,data)=> {
    
    let role = await Roles.findByIdAndUpdate(id,data)
    
    if(!role) return Promise.reject({
        status:404,
        message: "Error: No role found!"
    })

    let getUpdatedRole =  await Roles.findById(id)

    return {
        status: 200,
        message: "Role updated successfully!",
        data: getUpdatedRole
    };
}

const deleteRole = async (data)=> {

    let role = await Roles.findByIdAndDelete(data)
    
    if(!role) return Promise.reject({
        status:404,
        message: "Error: No role found!"
    })

    return {
        status: 200,
        message: "Role deleted successfully!"
    }
}

const findAll = async ()=> {

    let allRoles = await Roles.find({})

    if(!allRoles.length) return Promise.reject({
        status:404,
        message: "Error: No role found!"
    })

    return allRoles;

}


module.exports = {
    createRole,
    findRole,
    updateRole,
    deleteRole,
    findAll
}
