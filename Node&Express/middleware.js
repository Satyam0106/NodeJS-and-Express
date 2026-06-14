const express  = require('express')
const app = express()
const logger= require('./Texts/logger')
app.use(logger)
app.get('/',(req,res)=>{
    res.send('home')
})
app.listen(5000 , (req,res)=>{
    console.log("Server is listening to port 5000..")
})
