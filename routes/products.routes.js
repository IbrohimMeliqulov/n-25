import { Router } from "express";
import { createProduct } from "../controller/products.controller.js";

const productRouter = Router()

productRouter.post("/", createProduct)

export default productRouter