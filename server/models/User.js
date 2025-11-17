const mongoose = require("mongoose")
//const Basket = require("../models/Basket")

const userSchema = new mongoose.Schema({
    //name: String,
    userName: {
        type: String,
        required: true,
        unique: true//לעשות שיהיה שדה ייחודי
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    // age: Number,
    // city: {
    //     type: String
    //     //אולי enum
    // },
    role:{
        type:String,
        enum:["User","Admin"],
        default:"User"
    },
    // basket: {
    //     type: mongoose.Types.ObjectId,
    //     ref: "Basket",
    //     default:null,
    //     required: false
    // }
}, {
    timestamps: true
})

module.exports = mongoose.model("User", userSchema)