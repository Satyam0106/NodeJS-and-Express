import config from "./config.js"
import mongoose from "mongoose";


async function connectDB(uri){
    await mongoose.connect(config.MONGO_URI);
    console.log("Connected to the Database");
}
export default connectDB;
