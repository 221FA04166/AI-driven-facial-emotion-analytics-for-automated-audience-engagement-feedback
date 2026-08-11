const SuperAdminSchema = require('../models/users');
var Role = require('../models/roles');
var conf = require('../config');
var prompt = require('prompt');
const mongo = require('mongoose');

mongo.connect(conf.dbUrl, { useNewUrlParser: true })
mongo.set('useCreateIndex', true)

function rootAdmin() {
    var prompt_attributes = [
        {
            name: 'first_name',
            // The username must match below regular expression.
            validator: /^[a-zA-Z\s\-]+$/,
            // If username is not valid then prompt below message.
            warning: 'Username is not valid, it can only contains letters, spaces, or dashes'
        },
        {
            name: 'last_name',
            // The username must match below regular expression.
            validator: /^[a-zA-Z\s\-]+$/,
            // If username is not valid then prompt below message.
            warning: 'Username is not valid, it can only contains letters, spaces, or dashes'
        },
        {
            name: 'username',
            // The username must match below regular expression.
            validator: /^[a-zA-Z\s\-]+$/,
            // If username is not valid then prompt below message.
            warning: 'Username is not valid, it can only contains letters, spaces, or dashes'
        },
        {
            // The second input text is assigned to password variable.
            name: 'password',
            // Do not show password when user input.
            hidden: true
        },
        {
            // The third input text is assigned to email variable.
            name: 'email',
            // Display email address when user input.
            hidden: false
        }

    ];

    // Start the prompt to read user input.
    prompt.start();

    // Prompt and get user input then display those data in console.
    prompt.get(prompt_attributes, async function (err, result) {
        if (err) {
            console.log(err);
            return 1;
        } else {
            console.log('Command-line received data:');
            // Get user input from result object.
            var username = result.username;
            var password = result.password;
            var email = result.email;
            var first_name = result.first_name;
            var last_name = result.last_name;
            var email = result.email;
            var role = await Role.findOne({ "type": "root" }).then(res => {
                return res;
            })
            var data = {
                "first_name": first_name,
                "last_name": last_name,
                "email": email,
                "username": username,
                "password": password,
                "role": role._id,
                "status": true
            }
            SuperAdminSchema.create(data, function (err, user) {
                if (err) {
                    console.log('ERROR in creating Super Admin Created', err);
                    return
                };
                console.log('Super Admin Created Sucessfully');
                process.exit();
            });
        }
    });

}
rootAdmin();
