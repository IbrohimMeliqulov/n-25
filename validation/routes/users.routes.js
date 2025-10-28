import { Router } from "express";
import { createUser, getAll, login } from "../controllers/user.Controller.js";

const UserRouter=Router()

UserRouter.post("/register",createUser)
UserRouter.post("/login",login)
UserRouter.get("/",getAll)


export default UserRouter