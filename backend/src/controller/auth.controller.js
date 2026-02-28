const usermodel=require("../models/user.model")
const jsonwebtoken=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const { loginUser } = require("moongose/controller/user_controller")
const  userregister =async(req,res)=>{

    const {username,email,password,role="user"}=req.body

    const isuser = await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
})          
       if(isuser){
       return res.status(409).json({
            message:"user already exists"
        })
       }
    const hash= await bcrypt.hash(password,10)

       const user = await usermodel.create({
        username,
        email,
        password:hash,
        role
       })

       const token=jsonwebtoken.sign({
        id:user._id,
        role:user.role
       },process.env.JWT_SECRET)

       res.cookie("token",token)

       res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            email:user.email,
            role:user.role
        }
       })

}
const userlogin =async(req,res)=>{
    const{username,password,email}=req.body

    const user= await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(!user){
        return (res.status(401).json({
            message:"inavalid"
        }))
    }

    const ispassword=await bcrypt.compare(password,user.password)
    if(!ispassword){
        return (res.status(401).json({
            message:"inavalid password"
        }))
    }

    const token=jsonwebtoken.sign({
        id:user._id,
        role:user.role,

    },process.env.JWT_SECRET)

  res.cookie("token",token)
   
  res.status(200).json({
    message:"login successfully",
    user:{
        id:user._id,
        username:user.username,
        email:user.email,
        role:user.role
    }
  })
}
const logoutuser=async(req,res)=>{
    res.clearCookie("token")
    res.status(200).json({
        message:"clear successfully"
    })
}
module.exports={ userregister,userlogin ,logoutuser}
