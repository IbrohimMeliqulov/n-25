import { Router } from "express";
import { create, getAll, getOne, getTeamsByPlayer, remove, update } from "../controllers/team.controller.js";

const teamRouter = Router()

teamRouter.get("/getTeamsByPlayer/:player_id", getTeamsByPlayer)
teamRouter.get("/", getAll),
teamRouter.get("/:id", getOne)
teamRouter.post("/", create)
teamRouter.patch("/:id", update)
teamRouter.delete("/:id", remove)

export default teamRouter
