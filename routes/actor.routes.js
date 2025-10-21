import { Router } from "express";
import { actorController } from "../controllers/actor.controller.js";


const actorRouter=Router()

actorRouter.get("/",actorController.getAllActors)
actorRouter.post("/",actorController.create)
actorRouter.put("/:id",actorController.update)
actorRouter.delete("/:id",actorController.delete)

export default actorRouter