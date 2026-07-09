const User = require("../models/usersModel.js")
const mongoose = require("mongoose")
const {v4:uuidv4} = require("uuid")
const {getUser,setUser} = require("../service/auth.js")
async function handleCreateUserSignup (req,res) {
const {name,email,password} = req.body
await User.create({
    name,
    email,
    password
})
return res.redirect("/")
}

async function handleUserlogin(req,res) {
const {email,password} = req.body


const finduser = await User.findOne({email,password})
if(!finduser){
   return res.render("login.ejs",{
error : "something is wrong"
    })
}
 const sessionid = uuidv4()
setUser(sessionid,finduser )
res.cookie("uid",sessionid)
   return  res.redirect("/")
}

module.exports = {
    handleCreateUserSignup,
    handleUserlogin
}
