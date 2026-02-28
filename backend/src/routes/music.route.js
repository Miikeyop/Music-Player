const express=require("express")
const router=express.Router()
const authmiddleware=require("../middleware/auth.middleware")
const multer=require("multer")

const upload=multer({
    storage:multer.memoryStorage()
})

const musiccontroller=require("../controller/music.controller")



router.post('/upload',authmiddleware.verifytoken,upload.single('music'), musiccontroller.createmusic)

router.post('/album',authmiddleware.verifytoken,musiccontroller.createalbum)

router.get("/",authmiddleware.listenmusic,musiccontroller.getmusic)

router.get("/albums",authmiddleware.listenmusic,musiccontroller.getalbums)

// Artist-specific views
router.get("/my",authmiddleware.verifytoken,musiccontroller.getMyMusic)
router.get("/my-albums",authmiddleware.verifytoken,musiccontroller.getMyAlbums)

module.exports=router