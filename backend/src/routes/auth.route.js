const express=require("express")

const authrouter=express.Router()
const authcontroller=require("../controller/auth.controller")


authrouter.post("/register",authcontroller.userregister)

authrouter.post("/login",authcontroller.userlogin)

authrouter.post("/logout",authcontroller.logoutuser)




module.exports=authrouter