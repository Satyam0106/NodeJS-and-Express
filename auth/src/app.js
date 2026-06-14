import express from 'express';
import morgan from 'morgan' 
//morgan(':method :url :status :res[content-length] - :response-time ms')
import authRouter from '../routes/auth.routes.js';
const app = express();


app.use(express.json()); //Middleware
app.use(morgan("dev"));  //It also a middleware
//Morgan ka information copy mai hai toh dont worry ki y ekya hota hai 


//! Hmne yhan pe ek suffix lgaya hai which will help us the route to fetch data like the previous part is fxoed 
app.use("/api/auth" , authRouter); //suffix 
export default app;