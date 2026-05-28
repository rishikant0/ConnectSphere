import JWT from "jsonwebtoken";

export const generateToken = (userId , res) =>{
     const token = JWT.sign({userId},process.env.JWT_SECRET,{
        expiresIn : "5d"
     })
    
     res.cookie("token",token,{
        maxAge : 24*60*60*1000,
        httpOnly : true,
        secure: process.env.NODE_ENV === 'production',
        sameSite : process.env.NODE_ENV === 'production' ? "strict" : "lax"
     })
     
     return token;
}

export default generateToken;