import mongoose from "mongoose";


const UserSchema = new mongoose.Schema({

    name : {
        type:String,
         required : [true , "Email is required"],
        trim : true,
        minlength : 2,
        maxlength : 50
    },

    email : {
        type : String,
        required : [true , "Email is required"],
        unique : true,
        lowercase : true,
        trim : true,
        index : true
    }
    ,
    password : {
        type : String,
        required : [true , "Password is required"],
        minlength : 8,
        select : false
        
    }
} , {timestamps : true}
);

export default mongoose.model("User" , UserSchema);
