import { Router } from "express";
import actorRouter from "./actor.routes.js";
import movieRouter from "./movie.routes.js";


const MainRouter=Router()

MainRouter.use('/actor',actorRouter)
MainRouter.use('/movie',movieRouter)
export default MainRouter