const express = require('express')
const app = express()
 app.get('/',(req,res)=>{ //get mai hum do value dete hai (Path , callback function )
    console.log("Welcome to Our Server")
    res.send("Welcome to our Home Page")
 })
 app.get('/about',(req,res)=>{
    console.log("About Page")
    res.send("About Page")
 })
 app.all('*',(req,res)=>{
    res.status(404).send('<h1>The page is not availaible</h1>')
 })
app.listen(5000 ,()=>{
    console.log("The server is listening to 5000")
})