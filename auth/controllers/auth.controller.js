import userModel from "../models/user.model.js"; 
import crypto from "crypto";
import jwt from 'jsonwebtoken';
import config from "../src/config/config.js";

export async function registerUser(req, res) {
    const { username, email, password } = req.body;

    // Check if username or email already exists
    const userAlreadyRegistered = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if (userAlreadyRegistered) {
        return res.status(409).json({
            message: "Username or email already exists"
        });
    }
    

    // Hash the password
    const hashedPassword = crypto
        .createHash("sha256")
        .update(password)
        .digest("hex");

    // Create the user
    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    // Generate JWT
    const token = jwt.sign(
        {
            id: user._id,
        },
        config.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    // Send response
    return res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        },
        token,
    });
}


//!Now we have to deal with token as the user is regsitering and it is getting stored in the server 
//!so now the server will assign some tokens  to the user so he dont have to register again ad again 

//? For the formation of the token the token need a jwt secret
//? A JWT secret is a private key (a long random string) used to sign and verify JSON Web Tokens (JWTs)

export async function getMe(req, res){
    const token = req.header.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message: "Token not found",
        })
    }
    const decoded = jwt.verify(token, config.JWT_SECRET)
    console.log(decoded)
}