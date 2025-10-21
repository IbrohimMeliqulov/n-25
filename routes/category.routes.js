import { Router } from "express";
import { createCategory, deleteCategory, getAllCategories, updateCategory } from "../controller/category.controller.js";


const categoryRouter=Router()

categoryRouter.get("/",getAllCategories)
categoryRouter.post("/",createCategory)
categoryRouter.put("/:id",updateCategory)
categoryRouter.delete("/:id",deleteCategory)



export default categoryRouter