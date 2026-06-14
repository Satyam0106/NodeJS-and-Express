import userModel from "../models/user.model.js"; 
import crypto from "crypto";
import jwt from 'jsonwebtoken';
import config from "../src/config/config.js";

async function registerUser(req, res){
    const {username , email ,password} = req.body;
    const userAlreadyRegistered = await userModel.find ({

    //Now there are many condition which shoudl satisy so that there will be check of Users :
    $or: [
        {username}, 
        {email}
    ]
})
if(userAlreadyRegistered){
        res.status(409).json({
            message: "Username and email already exist"
        })
        
}
const hashedPassword = crypto.createHash("sha256").update(password).digest("hex"); //sha56 is one way hashig algo

const user = await userModel.create({
    username, 
    email , 
    password: hashedPassword
})

const token = jwt.sign({
    id:user._id,
}, config.JWT_SECRET,{
    expiresIn: "1d"
}
)
res.status(201).json({
    message: "User regsitered successfully",
    user:{
        username: user.username, 
        password: user.password,
    },
    token
});
}


export {registerUser};
//!Now we have to deal with token as the user is regsitering and it is getting stored in the server 
//!so now the server will assign some tokens  to the user so he dont have to register again ad again 

//? For the formation of the token the token need a jwt secret
//? A JWT secret is a private key (a long random string) used to sign and verify JSON Web Tokens (JWTs)




