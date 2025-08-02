// Check auth, isStudent, isAdmin
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req, res, next) => {
    try{
        // Extract JWT Token
        // Other Way to fetch token
        console.log("cookies", req.cookies.token);
        console.log("body", req.body.token);
        
        // Haam token 3 Thare Nikal Sakte Hai, cookies Se / body / header me se Nikal sakte hai 
        const token = req.cookies.SuhelKiCookies || req.body.token || req.header("Authorization").replace("Bearer","");
        if(!token || token === undefined){
            return res.status(401).json({
                success:false,
                message:'Token Missing',
            });
        }

        // Next Task -> Verify the token 
        try{
            const decode = jwt.verify(token,process.env.JWT_SECRET); // Secret key .env me hai
            console.log(decode);
            // Why Invaild
            req.user = decode; // Isse Hame User ka Role Pata Chale ga  
        }
        catch(error){
            return res.status(401).json({
                success:false,
                messaage:"Token is Invaild",
            });
        }
        next();
    }

    catch(error){
        return res.status(401).json({
            success:false,
            message:'Something went wrong, while verifying the token',
        })
    }
}

exports.isStudent = (req,res,next) => {
    try{
        if(req.user.role !== "Student"){
            return res.status(401).json({
                success:false,
                message:'This is the protected routes for student',
            });
        }
        next();
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"User role is not matching",
        })
    }
}

exports.isAdmin = (req,res,next) => {
    try{
        if(req.user.role !== "Admin"){
            return res.status(401).json({
                success:false,
                message:'This is the protected routes for Admin',
            });
        }
        next();
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Admin role is not matching",
        })
    }
}