import { Router } from "express";
import { Createmovie, deletemovie, getallmovies, Updatemovie } from "../controller/movie.controller.js";

const router=Router()

router.get("/",getallmovies)
router.post("/",Createmovie)
router.put("/:id",Updatemovie)
router.delete("/:id",deletemovie)


export default router