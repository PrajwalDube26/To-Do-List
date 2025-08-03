const { type } = require('@testing-library/user-event/dist/type');
const mongoose = require('mongoose');
const  {Schema} = mongoose;

const userSchema = new Schema({
    name: {
        type:String,
        require:true
    },
    email: {
        type:String,
        require:true,
        //unique : true
    },
    password: {
        type:String,
        require:true
    },
    date: {
        type:Date,
        default:Date.now
    },
    
});

const User=mongoose.model('user2',userSchema);
module.exports=User;