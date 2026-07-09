const {mongoose } = require("mongoose")

const url =  new mongoose.Schema({
shortId :{
    type:String,
    required:true,
    unique : true
},
redirected : {
    type : String,
    required : true,
   
},
visitedHistory :[{timestamps :{type : Number}}],
createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref : "users",
}
},

{timestamps:true}
)

const urlShortner =  mongoose.model("urlShortner",url)

module.exports = urlShortner