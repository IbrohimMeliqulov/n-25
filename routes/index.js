import { Router } from "express";
import ProductRouter from "./product.routes.js";
import categoryRouter from "./category.routes.js";


const MainRouter=Router()

MainRouter.use("/products",ProductRouter)
MainRouter.use("/category",categoryRouter)

export default MainRouter