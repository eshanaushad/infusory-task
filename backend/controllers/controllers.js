const model = require('../models/models')

exports.uploadModels = async(req,res) =>{
    console.log('inside upload models');
    const { name, description } = req.body;
    console.log(req.body);
    console.log(req.file);
    
    try{
        const modelsupl = new model({name,description,fileUrl: req.file.filename})
        await modelsupl.save()
       res.status(200).json({ message: "uploaded",modelsupl })
    }
    catch(err){
        res.status(500).json(err)

    } 
}

exports.getModels = async(req,res)=>{
    console.log('inside get models');
    
    try{
        const allModels = await model.find()
        res.status(200).json(allModels)

    }
    catch(err){
        res.status(500).json(err)
    }
}

exports.deleteModels = async(req,res)=>{
    const {id} = req.params
    try{
        const deletemodel = await model.findByIdAndDelete({_id:id})
        console.log(deletemodel);
        res.status(200).json({message:'model deleted'})
    }
    catch(err){
        res.status(500).json(err)
    }

}