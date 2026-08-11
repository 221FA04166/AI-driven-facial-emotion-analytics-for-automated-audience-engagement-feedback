const mongoose = require('mongoose');

const Schema = mongoose.Schema;
// create a schema

const userSchema = new Schema({
    first_name: { type: String, required: true, valueType: "String", default: null },
    last_name: { type: String, required: true, valueType: "String", default: null },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization' },
    username: { type: String, required: true, unique: true, valueType: "String", },
    password: { type: String, required: true, bcrypt: true },
    mobile: { type: String, valueType: "String", default: null },
    email: { type: String, required: true, unique: true, valueType: "String" },
    primary_language: { type: String, required: true, valueType: "String", default: "en" },
    known_language: { type: Array, valueType: "Array" },
    call_count: { type: Number, default: 0 },
    status: { type: Boolean, default: false, valueType: "Boolean" },
    online: { type: Boolean, default: false, valueType: "Boolean" }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } 
});



// the schema is useless so far
// we need to create a model using it
var User = mongoose.model('User', userSchema);

// make this available to our users in our Node applications
module.exports = User;