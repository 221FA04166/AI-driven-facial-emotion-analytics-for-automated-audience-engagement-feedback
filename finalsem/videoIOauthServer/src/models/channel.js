var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var uuidv4 = require('uuid/v4');
// create a schema
var Channel = new Schema({
    name: {
        type: String,
        valueType: "String",
        enum: [
            "engagejet",
            "botjet",
            "covnia"
        ],
        default: null
    },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization' },
    credentials: { type: Object, default: {} },
    custom_name: { type: String, default: null },
    uuid: { type: String, default: null },
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
// the schema is useless so far
// we need to create a model using it
var Channel = mongoose.model('Channel', Channel);

// make this available to our users in our Node applications
module.exports = Channel;