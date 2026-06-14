 import app from './src/app.js';
import connectDB from './src/config/database.js';


connectDB();


app.listen(3000 , ()=>{
    console.log("Server is listening to port 3000");
})
//Now we will connect it to the Database 