const mongoose = require('mongoose');

const Schema = mongoose.Schema;
// create a schema

const orgSchema = new Schema({
    name: { type: String, required: true, valueType: "String" },
    org_type: { type: String, valueType: "String", enum: [ "Enterprise", "Agency", "Partner", "SME"], default: "Enterprise" },
    parent: { type: String, valueType: "String" },
    org_id: { type: String, required: true, unique: true, valueType: "String" },
    active: { type: Boolean, default: true },
    org_settings: { type: Schema.Types.ObjectId, ref: 'org_settings' },
    license: { type: Schema.Types.ObjectId, ref: 'license' },
    owner: { type: Schema.Types.ObjectId, ref: 'owner' },
    client_id: { type: String, required: true, unique: true },
    client_secrect: { type: String, required: true, unique: true }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
})

// the schema is useless so far
// we need to create a model using it
var Organization = mongoose.model('Organization', orgSchema);

// make this available to our users in our Node applications
module.exports = Organization;