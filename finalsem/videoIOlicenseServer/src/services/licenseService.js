const Licence = require('../models/license');
const Role = require('../models/roles')
const _ = require('lodash');

const checkUserRole = async (id) => {
    let userRole = await Role.findOne({ _id : id})

    if (userRole.type === 'root') {
        return Promise.resolve({
            status: 200,
            granted: true
        })
    } else {
        return Promise.reject({
            status: 401,
            granted: false,
            message: "Unauthorized accessed!"
        })
    }
}

const createLicense = async (orgDetails) => {

    const license = await Licence.create(orgDetails);

    if (!license) return Promise.reject({
        status: 400,
        message: "License creation failed!"
    });

    return license
    
}

const viewLicense = async (org_id) => {
    
    const license = await Licence.findOne({
        organization : org_id
    })

    if (!license) return Promise.reject({
        status: 404,
        message: "Error: license not found!"
    })
    
    return license

}

const updateLicense = async ( org_id, data) => {

    let allowedUpdates = ['type', 'modules', 'start_date', 'end_date']
    const updates = Object.keys(data)
    const isValidOperation = updates.every(update => allowedUpdates.includes(update))

    if (!isValidOperation) {
        return Promise.reject({
            status: 400,
            message: "Error: Invalid update!"
        })
    }
    const license = await Licence.findOne({ organization: org_id })
    if (!license) return Promise.reject({
        status: 404,
        message: "Error: license not found!"
    })
    updates.forEach((update) => {
        license[update] = data[update]
    })
    await license.save()

    return {
        status: 200,
        message: "license updated successfully!",
        data: license
    };

}

const deleteLicense = async ( org_id ) => {

    let license = await Licence.findOneAndDelete({ organization: org_id })
    if (!license) return Promise.reject({
        status: 404,
        message: "Error: license not found!"
    })

    return {
        status: 200,
        message: "license deleted successfully!"
    }
}

module.exports = {
    createLicense,
    viewLicense,
    updateLicense,
    deleteLicense,
    checkUserRole
}