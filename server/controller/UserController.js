const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
    const { userName, password, email} = req.body
    if (!userName || !password || !email)
        return res.status(401).json({"message":"userName, password and email are required"})
    const duplicate = await User.findOne({userName:userName}).lean()
    if(duplicate)
        return res.status(409).send("this userName is already exsist!")
    if (!(email.includes("@") && email.includes(".")&& email.indexOf("@")<email.indexOf(".")&&email.indexOf(".") != email.length-1 && email.indexOf("@")>0))
        return res.status(404).send("your email is wrong!")
    const safePassword = await bcrypt.hash(password,10)
  
    const user = await User.create({userName, password:safePassword, email,role: "User"})
    if(user)
        return res.status(201).json({"message":`user ${userName} success created `})
    else
        return res.status(400).json({"message":"Did not success creating this user"})
}

const login = async (req, res) => {
    const { userName,password } = req.body
    if(!userName || !password)
        return res.send("userName and password are required!")
    const curUser = await User.findOne({userName:userName}).lean()
    if (!curUser)
        return res.status(401).send("Unauthorized!")
    const equalpass = await bcrypt.compare(password,curUser.password)
    if (!equalpass)
        return res.status(401).send("Unauthorized!")
    const updUser = {id:curUser._id,name:curUser.name,userName:curUser.userName,email:curUser.email,age:curUser.age,city:curUser.city,role:curUser.role}
    const accessToken = jwt.sign(updUser,process.env.ACCESS_TOKEN_SECRET)
    res.json({"token":accessToken})
}


module.exports = { register, login }