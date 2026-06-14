const express = require('express')
const app = express()
const fs = require('fs')
const path = require('path')
//app.get ke andr hmne file read krayi aur if file read hogyi then thik 
app.get("/Texts/random.txt" , (req,res)=>{
    fs.readFile(path.join(__dirname ,"Texts" , "random.txt" ,
     (err , data)=>{
    if(err){
        return res.status(500).send("File hasn't been found")
    }
    else{
        res.send(data)
    }
}))
});
app.use((req , res)=>{ // (*)this has stoppoed working in the newest version of the express as its replaced with newer version use 
    res.status(500).send(
        "<h1>The server is not responding</h1>"
    )
})
app.listen(5000 , (req ,res)=>{
    console.log("Server is listening to the port 5000....")
})