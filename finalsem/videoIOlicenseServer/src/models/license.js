var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// create a schema
var licenceSchema = new Schema({
    organization: { 
        type: Schema.Types.ObjectId,
        ref: 'Organization',
        required: true,
        unique: true 
    },
    type: {
        type: String,
        enum: [
            "on_premise",
            "on_cloud"
        ],
        default: "on_cloud"
    },
    modules: {
        type: Array,
        default: [
            { 
                module_name: 'video_call', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_with_invite', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_screen_share', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'video_call_screen_share_with_invite', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'cobrowsing', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'annotation', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            },
            { 
                module_name: 'whiteboard', allow: true, customization: false,
                start_date: { type: Date, default: null },
                end_date: { type: Date, default: null }  
            }
        ] 
        
    }
}, { versionKey: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// the schema is useless so far
// we need to create a model using it
var Licence = mongoose.model('covnia.io.licenses', licenceSchema);

// make this available to our users in our Node applications
module.exports = Licence;