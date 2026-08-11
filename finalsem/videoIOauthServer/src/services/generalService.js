const fetch = require('node-fetch');
const conf = require('../config')

const createOrgLicense = async (data,req) => {
    const url = `${conf.licenseServerHost}/license/create`

    console.log('log 7',data);

    if (!data.modules) {
        data.modules = [
            { 
                module_name: 'video_call', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_with_invite', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_screen_share', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_screen_share_with_invite', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'cobrowsing', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'annotation', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'whiteboard', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            }
        ]
    }
    
    let response = await fetch(url,{
        method: 'POST',
        body: JSON.stringify(data),
        headers: {  
            'Content-Type': 'application/json',
            'User-Agent': 'authServer',
            'cookie': req.headers.cookie
        }
    })

    let license = await response.json()
    if(!license) return new Error('License Error!')
    
    return license;
}

const fetchLicense = async (id,req) => {
    const url = `${conf.licenseServerHost}/license/view/${id}`
    const response = await fetch(url,{
        method: 'GET',
        headers: {  
            'Content-Type': 'application/json',
            'User-Agent': 'authServer',
            'cookie': req.headers.cookie
        }
    })

    const license = await response.json()

    if(!license) return new Error
    
    return license
}

const sendInvitationLinkByEmail = async(data,req) => {
    const url = `${conf.notificationServerHost}/notification/sendEmail`
    let body = {
        "from" : conf.verifiedEmail,
        "to" : data.email,
        "subject" : "Video Call Invitation!",
        "body" : `Please click on the given link to have a video call.
                   ${data.url}

                  
                  Thanks!
                  Note:- This is System generated mail, please don't respond it back!
                  `
    }
    
    if(data){
        let response = await fetch(url,{
            method: 'POST',
            body: JSON.stringify(body),
            headers: {  
                'Content-Type': 'application/json',
                'User-Agent': 'authServer',
                'cookie': req.headers.cookie
            }
        })
        let mailInfo = await response.json()
        console.log(mailInfo);
        if(!mailInfo) return new Error
        
        return mailInfo
    }
}

const forgotPasswordAlert = async (data,req) => {
    const url = `${conf.notificationServerHost}/notification/sendEmail`
    let body = {
        "from" : conf.verifiedEmail,
        "to" : data.email,
        "subject" : "Password Reset!",
        "body" : `You have successfully reset your password!.
                  Please login with the following credentials to access your account :-
                  
                  email:- ${data.email}
                  password:- ${data.password}

                  Thanks!
                  Note:- This is System generated mail, please don't respond it back!
                  `
    }
    console.log(data);
    if(data){
        let response = await fetch(url,{
            method: 'POST',
            body: JSON.stringify(body),
            headers: {  
                'Content-Type': 'application/json',
                'User-Agent': 'authServer',
                'cookie': req.headers.cookie
            }
        })

        let mailInfo = await response.json()
        if(!mailInfo) return new Error
        
        return mailInfo
    }
}

const registrationAlert = async (data,req) => {
    const url = `${conf.notificationServerHost}/notification/sendEmail`
    let body = {
        "from" : conf.verifiedEmail,
        "to" : data.email,
        "subject" : "Registration Alert!",
        "body" : `Congratulations! 
                  You have been added as Role of ${data.role} in ${data.organization}.
                  Please login with the following credentials to access your account :-
                  
                  email:- ${data.email}
                  password:- ${data.password}

                  Thanks!
                  Note:- This is System generated mail, please don't respond it back!
                  `
    }
    
    if(data){
        let response = await fetch(url,{
            method: 'POST',
            body: JSON.stringify(body),
            headers: {  
                'Content-Type': 'application/json',
                'User-Agent': 'authServer',
                'cookie': req.headers.cookie
            }
        })

        let mailInfo = await response.json()
        if(!mailInfo) return new Error
        
        return mailInfo
    }
}



module.exports = {
    createOrgLicense,
    registrationAlert,
    fetchLicense,
    forgotPasswordAlert,
    sendInvitationLinkByEmail
}