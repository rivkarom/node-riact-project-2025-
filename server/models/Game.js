const mongoose = require("mongoose")

const gameSchema = new mongoose.Schema({
    code:{
        type: String,
        required: true,
        uniqe:true
    },
    name:{
        type: String,
        required: true
    },
    quantity:{
        type: Number,
        required: true
    },
    price: Number,
    image:String
},{
    timestamps: true
})

module.exports = mongoose.model("Game",gameSchema)