import jwt from "jsonwebtoken";

import User from "../models/User.js";

export const isAuthenticated = async(req , res , next) => {
    try {
        
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({
                message : "Please login first"
            })
        };

        //verify jwt
        const decoded = jwt.verify(
            token , process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id);
        

        if(!user){
            return res.status(401).json({
                message : "User no longer exists"
            });
        }
        //attaching user tp request;
        req.user = user;

        // moving to next middleware
        next();
    } catch (error) {
        return res.status(401).json({
            message : "Invalid or expired token"
        })
    }
}