const express = require('express')
const app = express()
app.use(express.json())
let data = [{
    id:1,
    name:"Satyam",
    age:19
}]
app.patch('/data/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const user = data.find(u=>u.id ===id);
    if(!user){
         return res.status(404).json({
            message: "User not found"
        });
    }
    if(req.body.name != undefined){
        user.name = req.body.name;
    }
    if(req.body.age !=undefined){ //Here we use undefined because it can fail for the value of 0 thats why we use undefined here
        user.age= req.body.age;
    }
    res.send(user); //Send it vback to client with the status of 200 by default
})
app.listen(5000,()=>{
    console.log("The port is listening to the port 5000...")
})

