import { Router } from "express";
import { createProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/product.controller.js";


const router=Router()

router.get("/",getAllProducts)
router.get("/:id",getOneProduct)
router.post("/",createProduct)
router.put("/:id",updateProduct)
router.delete("/id",deleteProduct)

export default router