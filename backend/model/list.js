const { type } = require('@testing-library/user-event/dist/type');
const mongoose = require('mongoose');


const listSchema = new mongoose.Schema({
    
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }, // Link each todo to a user
    title: { 
        type: String, 
        required: true 
    }, 
    description: { 
        type: String 
    },
    status: { 
        type: String, 
        enum: ['pending', 'in-progress', 'completed'], 
        default: 'pending' 
    },
    priority: { 
        type: String, 
        enum: ['low', 'medium', 'high'], 
        default: 'medium' 
    }, 
    dueDate: { 
        type: Date 
    }, 
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
    
});

const List=mongoose.model('list1',listSchema);
module.exports=List;
