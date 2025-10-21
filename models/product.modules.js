import { model, Schema } from "mongoose"

const productSchema=new Schema({
    title:String,
    price:Number,
    color:String,
    quantity:Number
},{timestamps:true})


const ProductModel=model("product",productSchema)

export default ProductModel