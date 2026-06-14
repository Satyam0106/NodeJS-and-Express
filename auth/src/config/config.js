import dotenv from "dotenv";

dotenv.config();
//It is used to access the variables of the .env file 
//Now importing the dotenv module helps a lot with the accessing of the variable 

//The config is the method used to do all the fnctionalities like to 


//Handling the erro in the Database  
if(!process.env.MONGO_URI){
    throw new Error("MONGO_URI is not defined in the eviroment variable ")
}
if(!process.env.JWT_SECRET){
    throw new Error("JWT_SECRET is not defined in the enviroment variables");
}
const config ={
    MONGO_URI: process.env.MONGO_URI , 
    JWT_SECRET: process.env.JWT_SECRET
};
export default config ; 


