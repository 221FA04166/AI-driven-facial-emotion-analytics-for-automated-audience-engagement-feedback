const mongoose = require('mongoose');


const Schema = mongoose.Schema;
// create a schema

const ownerSchema = new Schema({
    first_name: { type: String, required: true, valueType: "String", default: null },
    last_name: { type: String, required: true, valueType: "String", default: null },
    mobile: { type: String, valueType: "String", default: null },
    email: { type: String, required: true,  valueType: "String" },
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } 
});



// the schema is useless so far
// we need to create a model using it
var Owner = mongoose.model('owner', ownerSchema);

// make this available to our users in our Node applications
module.exports = Owner;