import { Router } from "express";
import { ExpenseController } from "../controllers/expense.controller.js";

const router=Router()

router.get("/",ExpenseController.getAll)
router.get("/:id",ExpenseController.getOne)
router.post("/",ExpenseController.create)
router.put("/:id",ExpenseController.update)
router.delete("/:id",ExpenseController.delete)

export {router as expenseRouter}
