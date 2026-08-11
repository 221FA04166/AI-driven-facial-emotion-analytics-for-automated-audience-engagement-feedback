const fetch = require('node-fetch');
const conf = require('./config')
const _ = require('lodash')
const jwt = require('jsonwebtoken')
const Organization = require('./models/organization')

const fetchLicense = async (id,req) => {
    const url = `${conf.licenseServerHost}/license/view/${id}`
    const response = await fetch(url,{
        method: 'GET',
        headers: {  
            'Content-Type': 'application/json',
            'User-Agent': 'webrtcServer',
            'cookies': req.cookies.secretname
        }
    })

    const license = await response.json()
    let webRtcModule = _.find(license.modules, 
        module => {
            if(module.module_name === "video_call_screen_share" && module.allow){
                return true
            }else{
                return false
            }
        }
    )
    return webRtcModule;
}

const validateApiToken = async (id,req) => {

    var organization = await Organization.findById(id);
    if(!organization) return Promise.reject({
        status: 404,
        message: "Error: Organisation not found!"
    })
   
    const authHeader = req.headers['authorization']
    
    const parts = authHeader.split('Bearer ') 
    const token = parts[1]
   
    if (token.length < 1) throw new Error("Token not found!") // if there isn't any token
   
    let tokenStatus = token.trim('') === organization.client_secrect;
    return tokenStatus
} 



module.exports = {
    fetchLicense,
    validateApiToken
}