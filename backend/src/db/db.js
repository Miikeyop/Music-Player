const mongoose=require("mongoose");
const { model } = require("mongoose");

const connectDB=async()=>{
    console.log("URI:", process.env.MONGO_URI)
   await mongoose.connect(process.env.MONGO_URI)
   console.log("db connected");
   
}

module.exports=connectDB