const mongoose = require('mongoose')
const modelSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    fileUrl:{
        type:String,
        required:true
    },

})
module.exports = mongoose.model('models',modelSchema)