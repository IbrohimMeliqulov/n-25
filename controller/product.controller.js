import ProductModel from "../models/product.modules.js"

const createProduct=async (req,res)=>{
    try{
        const product =ProductModel.create(req.body)
        return res.status(201).send(product)
    }catch(err){
        console.log(err)
    }
}


const getAllProducts=async (req,res)=>{
    try{
        const products=await ProductModel.find()
        res.status(200).send(products)
    }catch(err){
        console.log(err)
    }
}

const deleteProduct=async (req,res)=>{
    try{
        const product_id= req.params.id
        const foundedproduct=await ProductModel.findById({_id:product_id})
        if(!foundedproduct) return res.status(404).send({message:`${product_id} not found`})
        const product=await ProductModel.deleteOne({_id:product_id})
        return res.status(200).send(product)
    }catch(err){
        console.log(err)
    }
}


const updateProduct=async (req,res)=>{
    try{
        const product_id=req.params.id
        const foundedeproduct=await ProductModel.findById({_id:product_id})
        if(!foundedeproduct) return res.status(404).send({message:`${product_id} not found`})
        const product=await ProductModel.updateOne(                                             
            {_id:product_id},
            {$set:req.body})
        return res.status(200).send({product})
    }catch(err){
        console.log(err)
    }
}

export {createProduct, getAllProducts,deleteProduct,updateProduct}