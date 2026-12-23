import express from "express";

import { signup , login , logout } from "../controllers/authLogic.js";

import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signUp" , signup )
router.post("/login" , login );
router.post("/logout" , logout);

router.get("/me" , isAuthenticated , (req , res) => {
    return res.status(200).json({
        user : {
            id : req.user._id,
            name : req.user.name,
            email : req.user.email
        }
    })
})
export default router;

