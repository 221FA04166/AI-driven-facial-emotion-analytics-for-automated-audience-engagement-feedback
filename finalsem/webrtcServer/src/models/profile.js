const mongoose = require('mongoose');
const Schema = mongoose.Schema;
// create a schema
const profileSchema = new Schema({
    first_name: { type: String, required: true, valueType: "String", default: null },
    last_name: { type: String,  valueType: "String", default: null },
    session: { type: String, required: true, valueType: "String" },
    feedback: { type: Object, valueType: "Object", default: null},
    emotional_ai: { type: Object, valueType: "Object", default: null}
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// the schema is useless so far
// we need to create a model using it
const Profile = mongoose.model('Profile', profileSchema);

// make this available to our users in our Node applications
module.exports = Profile;