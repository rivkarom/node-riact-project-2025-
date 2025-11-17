const express = require("express")
const app = express()
require("dotenv").config()
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const PORT = process.env.PORT || 8888
const mongoose = require("mongoose")
const connectDB = require("./config/dbConn")

app.get('/',(req,res)=>{
    res.send("Home Page")
})

connectDB()
app.use(cors(corsOptions))
app.use(express.json())
app.use('/api/users', require("./routes/UsersRouter"))
app.use('/api/games',require("./routes/GameRouter"))
app.use('/api/baskets',require("./routes/basketRouter"))



mongoose.connection.once('open',()=>{
    console.log("successed connected to DB")
    app.listen(PORT,()=>{
        console.log(`server is running on port ${PORT}`)
    })
})

mongoose.connection.on('error',err=>{
    console.log(err)
})


