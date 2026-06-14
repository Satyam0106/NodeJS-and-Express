import mongoose from 'mongoose';
const userSchema = ({
    username : {
        type : String ,
        required : [true , "Username is required "], 
        uinque :[true ,"Username must be unique"]
    },
    email :{
        type : String ,
        required : [true , "Email is required "], 
        uinque :[true ,"Email must be unique"]
    },
    password:{
        type :String , 
        required :[true ,"Password is required"]
    }
})

const userModel = mongoose.model("users" , userSchema);

export default userModel ;
