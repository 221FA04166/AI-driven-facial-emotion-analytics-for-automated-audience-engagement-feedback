const mongoose = require('mongoose');
const Schema = mongoose.Schema;
// create a schema
const sessionSchema = new Schema({
    session_id: { type: String, required: true },
    user_id: { type: Schema.Types.ObjectId, ref: 'User' },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization' },
    started_time: { type: Date, default: new Date(Date.now()) },
    ended_time: { type: Date, default: new Date(Date.now() + 3600000) }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
// the schema is useless so far
// we need to create a model using it
const Session = mongoose.model('Session', sessionSchema);

// make this available to our users in our Node applications
module.exports = Session;