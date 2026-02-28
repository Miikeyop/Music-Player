const musicmodel=require("../models/music.model")
const jwt=require("jsonwebtoken")

const albummodel=require("../models/album.model")

const {uploadmusic}=require("../services/storage.service")


const createmusic=async(req,res)=>{
    

     const{title}=req.body

     const file=req.file


     const result=await uploadmusic(file.buffer.toString("base64"))
     console.log("Upload Result:", result)

     const music =await musicmodel.create({
        uri:result.url,
        title,
        artist:req.user.id
     })

     res.status(201).json({
        message:'music upload successfully',
        music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.artist
        }
        
     })
     } 
const createalbum =async(req,res)=>{
  
    const { title ,musics} =req.body
     
    const album =await albummodel.create({
        artist:req.user.id,
        title,
        music:musics
    })

    res.status(201).json({
        message:"album created",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            music:album.music

        }
    })

  }

const getmusic=async(req,res)=>{
    const music=await musicmodel.find().limit(20).populate('artist',"username email")
    res.status(200).json({
        message:"music fetched successfully",
        musics:music
    })
}

const getalbums=async(req,res)=>{
    const album= await albummodel
    .find()
    .populate('artist',"username email")
    .populate('music')
    res.status(200).json({
        message:"albums fetched successfully",
        albums:album
    })
}

const getMyMusic = async (req,res)=>{
   const music = await musicmodel
   .find({artist:req.user.id})
   .populate('artist',"username email")

   res.status(200).json({
    message:"artist music fetched successfully",
    musics:music
   })
}

const getMyAlbums = async (req,res)=>{
   const albums = await albummodel
   .find({artist:req.user.id})
   .populate('artist',"username email")
   .populate('music')

   res.status(200).json({
    message:"artist albums fetched successfully",
    albums
   })
}

module.exports={createmusic,createalbum,getmusic,getalbums,getMyMusic,getMyAlbums}


