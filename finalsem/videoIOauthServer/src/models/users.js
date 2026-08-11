const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const Schema = mongoose.Schema;
// create a schema

const userSchema = new Schema({
    first_name: { type: String, required: true, valueType: "String", default: null },
    last_name: { type: String, required: true, valueType: "String", default: null },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization' },
    username: { type: String, required: true, unique: true, valueType: "String", },
    password: { type: String, required: true, bcrypt: true },
    role: { type: Schema.Types.ObjectId, ref: 'Roles' },
    mobile: { type: String, valueType: "String", default: null },
    email: { type: String, required: true, unique: true, valueType: "String" },
    primary_language: { type: String, required: true, valueType: "String", default: "en" },
    known_language: { type: Array, valueType: "Array" },
    department: { type: Schema.Types.ObjectId, ref: 'department' },
    call_count: { type: Number, default: 0 },
    status: { type: Boolean, default: false, valueType: "Boolean" },
    online: { type: Boolean, default: false, valueType: "Boolean" }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } 
});


// store the password in hashed tokens
userSchema.pre('save', async function (next) {
    const user = this

    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 8)
    }

    next()
})


// the schema is useless so far
// we need to create a model using it
var User = mongoose.model('User', userSchema);

// make this available to our users in our Node applications
module.exports = User;