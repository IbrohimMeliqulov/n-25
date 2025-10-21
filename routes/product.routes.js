import { Router } from "express";
import { createProduct, deleteProduct, getAllProducts, updateProduct } from "../controller/product.controller.js";

const  ProductRouter=Router()

ProductRouter.get("/",getAllProducts)
ProductRouter.post("/",createProduct)
ProductRouter.delete("/:id",deleteProduct)
ProductRouter.put("/:id",updateProduct)



export default ProductRouter