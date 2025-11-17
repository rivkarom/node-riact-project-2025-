
const mongoose = require("mongoose")

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.DB_URI)
    }catch(err){
        console.error("Error on connect to DB")
    }
}

module.exports = connectDB