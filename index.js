const express = require("express") 
const app = express()
const port = 8002
const {handleconnection} = require("./connection.js")
const  mongoose  = require("mongoose")
const router = require("./routes/urlroute.js")
const path = require('path')
const cookie  = require("cookie-parser")
const {RestrictTologinONly} = require("./middleware/authmiddleware.js")
// 
const urlShortner = require("./models/urlmodel.js")
const staticRouter = require("./routes/staticRouter.js")
const userRouter = require("./routes/userRouter.js")
const cookieParser = require("cookie-parser")

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())


app.set('view engine', "ejs")
app.set('views',path.resolve("./views"))


// ui for ejs

app.use("/url" ,RestrictTologinONly,router)
app.use("/user",userRouter)
app.use("/",staticRouter)
// app.get("/:shortId",async (req,res)=>{
// const shortId = req.params.shortId
// const enter = await urlShortner.findOneAndUpdate({shortId},{$push:{visitedHistory:{timestamps : Date.now()}}})
// res.redirect(enter.redirected)
// })


handleconnection("mongodb://127.0.0.1:27017/short-url-duplicate").then(()=>{
    console.log("mongoDB connected !!")
}).catch((err)=>{
console.log(`err in monogdb connection ${err}`)
})
mongoose.connection.syncIndexes(); 









app.listen(port,()=>{
console.log(`server is listening t port ${port}`)
})



