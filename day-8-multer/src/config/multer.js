const multer = require('multer')

const storage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null,'uplods/')
    },
    filename:(req,file,cb) =>{
        cb(null,Date.now() + file.originalname)
    },
})

const memory = multer.memoryStorage()

const upload = multer({storage})

module.exports = upload