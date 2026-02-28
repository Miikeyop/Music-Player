const jwt=require("jsonwebtoken")

const verifytoken=async(req,res,next)=>{
    const token =req.cookies.token
    if(!token){
    return res.status(401).json({
        message:"unauthorised"
    })

}
  
   try {

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    if(decoded.role!='artist'){
    
    return res.status(403).json({
        message:"not access"
    }) 
    }
    req.user=decoded
    next()
   } catch (error) {
     
    return res.status(401).json({
        message:"unauthorised"
    })

   }



}

const listenmusic=async(req,res,next)=>{
const token =req.cookies.token
    if(!token){
    return res.status(401).json({
        message:"unauthorised"
    })

}
  
   try {

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    if(decoded.role!='user'){
    
    return res.status(403).json({
        message:"not access"
    })
    }
    req.user=decoded
    next()
   } catch (error) {
     
    return res.status(401).json({
        message:"unauthorised"
    })

   }
    

}
module.exports={verifytoken,listenmusic}