import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


export const signup = async(req , res) => {

   try {
     const {name , email , password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({message : "All fields are required"})
    }

    if(password.length < 8){
        return res.status(400).json({message : "Password must be atleast 8 characters"});

    }
    
    const normalizedEmail = email.trim().toLowerCase();
    const UserRegisterd = await User.findOne({email : normalizedEmail });

    if(UserRegisterd){
        return res.status(409).json({message : "User already exist"});
    }

    const hashPassword = await bcrypt.hash(password , 10);

   const newUser = await User.create({
        name,
        email,
        password:hashPassword
    })

   
    return res.status(201).json({message : "User created Successfully" ,
        users : {
            id : newUser._id,
            name : newUser.name,
            email : newUser.email
        }
    });
   } catch (error) {
    
    if(error.code === 11000){
        return res.status(409).json({message : "Email already registered"});
    }

     console.log("Signup error" , error);
      return res.status(500).json({message : "server side problem"})
   }

}

export const login = async(req , res) => {
    try {
        
        const {email , password} = req.body;
        

        if(!email || !password){
            return res.status(400).json({message : "Email and password are required"});
        }
        const normalizedEmail = email.trim().toLowerCase();
         const user = await User.findOne({email : normalizedEmail}).select("+password");

         if(!user ){
            return res.status(401).json({ message: "Invalid Credentials" });
         }

         const isPasswordCorrect = await bcrypt.compare(
            password , 
            user.password
         );

         if(!isPasswordCorrect){
            return res.status(401).json({message : "Invalid Credentials" })
         }
        
         // generate token
         const token = jwt.sign(
            {id : user._id},
            process.env.JWT_SECRET,
            {expiresIn : "7d"}
         );

         res.cookie("token" , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite :"lax",
            maxAge : 7 * 24 * 60 * 60 * 1000
         })
         return res.status(200).json({message : "Login Successfully", 
            user : {
                id : user._id,
                name : user.name,
                email : user.email
            }
         });
    } catch (error) {

        console.error(error)
        return res.status(500).json({message : "Server error" , error : error.message})
    }
}


export const logout = async(req , res) => {
    
    res.clearCookie("token" , {
        httpOnly : true,
        secure : process.env.NODE_ENV === "production",
        sameSite : "lax"
    });

    return res.status(200).json({
        message : "Logget out successfully"
    })
}
// export default router;