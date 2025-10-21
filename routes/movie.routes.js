import { Router } from "express";
import { movieController } from "../controllers/movie.controller.js";


const movieRouter=Router()


movieRouter.get("/",movieController.getAllMovies)
movieRouter.post("/",movieController.create)
movieRouter.put("/:id",movieController.update)
movieRouter.delete("/:id",movieController.delete)

export default movieRouter