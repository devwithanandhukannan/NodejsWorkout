const Product = require('../models/product_model')

exports.createProduct = async(req,res) =>{
    try{
        const data = await Product.create(req.body);
        res.status(201).json({data});
        
    }catch(e){
        res.status(400).json({message:e})
    }
}

exports.getProduct = async(req, res)=>{
    try{
        const data = await Product.find();
        res.status(201).json(data)
    }catch(e){
        res.status(400).json({'message':{e}})
    }
}

exports.getProductByID = async(req,res)=>{
    try{
        const data = await Product.findById(req.params.id)
        res.status(201).json(data)
    }catch(e){
        res.status(400).json({'message':e})
    }
}

exports.updateProduct = async (req,res)=>{
    try{
        const data = await Product.findByIdAndUpdate(
            req.params.id,  // 1. Which document to update
            req.body,       // 2. What changes to apply
            {new:true}      // 3. Return updated object
        )
        res.status(201).json(data)
    }catch(e){
        res.status(400).json(e)
    }
}

exports.deleteProduct = async(req,res)=>{
    try{
        const data = await Product.findByIdAndDelete(req.params.id)
        res.status(201).json(data)
    }catch(e){
        res.status(400).json(e)
    }
}