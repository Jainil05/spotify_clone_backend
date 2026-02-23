const mongoose = require("mongoose");

const user_schema = new mongoose.Schema({
    username:{
        type: String,
        unique : true,
        required: true
    },
    email:{
        type: String,
        unique : true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role:{
        type : String,
        enum : ['user','artist'],
        default : 'user',
    }
});

const usermodel = mongoose.model("user",user_schema);

module.exports = usermodel;


