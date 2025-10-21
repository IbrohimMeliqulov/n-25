import {model, Schema} from "mongoose"


const categorySchema=new Schema({
    title:String,
    color:String    
},{timestamps:true})

const CategoryModel=model("category",categorySchema)

export default CategoryModel