const mongoose = require('mongoose');
const Schema = mongoose.Schema;
// create a schema
const rolesSchema = new Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    description: String
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
// the schema is useless so far
// we need to create a model using it
const Roles = mongoose.model('Roles', rolesSchema);

// make this available to our users in our Node applications
module.exports = Roles;