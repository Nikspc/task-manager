import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]; //only take token.

    if(!token){
        return res.status(401).json({message: "Not authorized"});
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch{
        return res.status(401).json({message:"Invalid Token"});
    }
};

export default protect;