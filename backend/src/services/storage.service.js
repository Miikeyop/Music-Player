const{ImageKit}=require("@imagekit/nodejs")

const imagekit=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadmusic(file){
   const result =await imagekit.files.upload({
    file,
    fileName:'music'+Date.now(),
    folder:"backend/project2/music"
   })

   return result;

}

module.exports={uploadmusic}