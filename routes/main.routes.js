import { Router } from "express";
import teamRouter from "./team.routes.js";
import playerRouter from "./player.routes.js";
import teamPlayerRouter from "./player_team.routes.js";


const mainRouter = Router()

mainRouter.use("/teams", teamRouter)
mainRouter.use("/players", playerRouter)
mainRouter.use("/playersTeams", teamPlayerRouter)

export default mainRouter;
