import { Router } from "express";
import { create, getAll, remove } from "../controllers/player_team.controller.js";

const teamPlayerRouter = Router()

teamPlayerRouter.get("/", getAll),
teamPlayerRouter.post("/", create)
teamPlayerRouter.delete("/:id", remove)

export default teamPlayerRouter
