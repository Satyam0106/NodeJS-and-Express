const express = require('express')
const {connectToMongoDB} = require('./connect')
const urlRoute  = require("./routes/url")
const app = express();
const PORT = 5001

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(()=>{
     console.log("MongoDB is connected ");
})

app.use("/url" , urlRoute);
app.listen(PORT ,()=>{
    console.log("Server is listening to port `${PORT}`"); 
})

//To set the initially we have to use the MVC artictechture so now we have to set it up fiirst 
