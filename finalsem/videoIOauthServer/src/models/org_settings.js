const mongoose = require('mongoose');

const Schema = mongoose.Schema;
// create a schema
const org_settings_schema = new Schema({
    organization: { type: Schema.Types.ObjectId, ref: 'Organization' },
    allowed_domains: { type: Array, default: { domain_verified: false, domain: null, email_id: null } }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
// the schema is useless so far
// we need to create a model using it
var org_settings = mongoose.model('org_settings', org_settings_schema);

// make this available to our users in our Node applications
module.exports = org_settings;