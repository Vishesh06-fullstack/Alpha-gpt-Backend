import mongoose from "mongoose";
import 'dotenv/config';
const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongodb successfully connected");
    }
    catch(error){
        console.log("Error while connected to databse" , error.message);
    }
}
export default connectDB;