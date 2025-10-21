import CategoryModel from "../models/category.model.js";


const createCategory=async (req,res)=>{
    try{
        const category=await CategoryModel.create(req.body)
        return res.status(201).send(category)
    }catch(err){
        console.log(err)
    }
}


const getAllCategories=async(req,res)=>{
    try{
        const categories=await CategoryModel.find()
        return res.status(200).send(categories)
    }catch(err){
        console.log(err)
    }
}


const deleteCategory=async (req,res)=>{
    try{
        const category_id=req.params.id
        const foundedCategory=await CategoryModel.findById({_id:category_id})
        if(! foundedCategory) return res.status(404).send({message:`${category_id} not found`})
        const category=await CategoryModel.deleteOne({_id:category_id})
        return res.status(200).send({message:`${category_id} deleted`})
    }catch(err){
        console.log(err)
    }
}

const updateCategory=async (req,res)=>{
    try{
        const id=req.params.id
        const foundedcategory= await CategoryModel.findById({_id:id})
        if(! foundedcategory) return res.status(404).send({message:`${id} not found`})
        const category=await CategoryModel.updateOne(                                             
                    {_id:id},
                    {$set:req.body})
        return res.status(200).send({category})
    }catch(err){
        console.log(err)
    }
}

export {updateCategory,deleteCategory,getAllCategories,createCategory}