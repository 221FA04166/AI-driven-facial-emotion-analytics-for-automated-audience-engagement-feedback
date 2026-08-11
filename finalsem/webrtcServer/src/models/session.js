const mongoose = require('mongoose');
const Schema = mongoose.Schema;
// create a schema
const sessionSchema = new Schema({
    session_id: { type: String, required: true },
    host: { type: Schema.Types.ObjectId, ref: 'Profile' },
    user: { type: Schema.Types.ObjectId, ref: 'Profile' },
    room_id : { type: String, required: true},
    profileId : { type: String, default: null},
    started_time: { type: Date, default: new Date(Date.now()) },
    ended_time: { type: Date, default: new Date(Date.now() + 7200000) }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }});
// the schema is useless so far
// we need to create a model using it
const Session = mongoose.model('Meeting_session', sessionSchema);

// make this available to our users in our Node applications
module.exports = Session;