const {admin} = require("../config/firebase")

const verifyToken = async (req,res,next) => {
    try {
        const header = req.headers.authorization;
        if(!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({
                success:false,
                message:"unauthorized token provided"

            });
         
        }
        const token = header.split(" ")[1];
        console.log("Verifying token for /me...");
        const decodedToken=await admin.auth().verifyIdToken(token)
        console.log("Token verified. UID:", decodedToken.uid);
        req.user={
            uid:decodedToken.uid,
            email:decodedToken.email,
            role:decodedToken.role
        };
        next();
    }
    catch(error){
        console.log(error)
        return res.status(401).json({
            success:false,
            message:"unauthorized:Invalid or expired token",
            error:error.message,
        });
    }

}

module.exports={verifyToken}
