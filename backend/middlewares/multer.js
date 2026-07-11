const multer = require('multer')
const path = require("path");

const uploadPath = path.join(__dirname, "../uploads");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },


    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }

});

const fileFilter = (req, file, cb) => {

    const ext = path.extname(file.originalname).toLowerCase();

    if (ext === ".glb") {
        cb(null, true);
    } 
    else {
        cb(new Error("Only GLB files are allowed"), false);
    }

};

const multerConfig = multer({
    storage,
    fileFilter

}) 
module.exports = multerConfig