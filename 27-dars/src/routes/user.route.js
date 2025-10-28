import { Router } from "express";
import { createUser, getAllUsers, getOneUser,updateUser,deleteUser } from "../controller/user.controller.js";

const router=Router()

router.get("/", getAllUsers)
router.get("/:id",getOneUser)
router.post("/",createUser)
router.put("/:id",updateUser)
router.delete("/id",deleteUser)

export default router