const express = require("express");
const router = express.Router();

const {login, signup} = require("../Controllers/Auth");
const {auth, isStudent, isAdmin} = require("../middlewares/auth");
const User = require("../models/User");

router.post("/login", login);
router.post("/signup", signup);

// Testing protected routes for single middleware
router.get("/test",auth, (req,res) => {
    res.json({
        success:true,
        message:'Welcome to the Protected route for TESTS',
    })
})
// Protected Routes -> Ham isme Batayange ki Konsa MiddleWare Use Hoga
router.get("/student", auth, isStudent, (req,res) => {
    res.json({
        success:true,
        message:'Welcome to the Protected route for Student',
    })
});

router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success:true,
        message:'Welcome to the Protected route for admin',
    })
});

router.get("/getEmail", auth, async (req,res) =>{
     try{
        const id = req.user.id;
        console.log("ID:", id);
        const user = await User.findById(id);

        res.status(200).json({
            success:true,
            user:user,
            message:"Welcome to email route",
        })
     }

     catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
            message:"Fat Gaya Code",
        })
     }
});

module.exports = router;