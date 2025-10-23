import { Router } from "express";
import { create, getAll, getOne, getPlayersByTeam, remove, update } from "../controllers/player.controller.js";

const playerRouter = Router()

playerRouter.get("/getByTeam/:team_id", getPlayersByTeam)
playerRouter.get("/", getAll),
playerRouter.get("/:id", getOne)
playerRouter.post("/", create)
playerRouter.patch("/:id", update)
playerRouter.delete("/:id", remove)

export default playerRouter
