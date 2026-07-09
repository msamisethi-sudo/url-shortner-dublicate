
const urlShortner = require("../models/urlmodel.js")

const { nanoid }  = require('nanoid') 


async function handlecreateurlShortner (req,res) {
    const body = req.body
if(!body || !body.url) {
    res.status(400).json({
        url : "url is required"
    })

}

const shortId = nanoid()
await urlShortner.create({
    shortId : shortId,
    redirected : body.url,
    visitedHistory : [],
    createdBy:req.user_id,
})
return res.render("home.ejs",{id : shortId})

}


//  current analytics 

async function handleAnalytics   (req,res) {
const shortId = req.params.shortId
const result = await urlShortner.findOne({ shortId})

   return res.json({
        totalclicks  : result.visitedHistory.length,
        analytics : result.visitedHistory

    }) 

}

module.exports = {handlecreateurlShortner,handleAnalytics

}