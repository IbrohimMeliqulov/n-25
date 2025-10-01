import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)

const dbPath=path.join(__dirname,"../db/expense.json")
/* 
create:
created-at:date,
description:apple/banana,
category[],
amount:number
*/


export const ExpenseController={
    create:async function(req,res,next){
        try{
            const body= req.body
            console.log(body)
            let expenses=JSON.parse(await fs.readFile(dbPath,"utf-8"))
            if(body){
                const newexpense={id:Date.now(),"created_at":new Date(),...body}
                expenses.push(newexpense)
                await fs.writeFile(dbPath,JSON.stringify(expenses,null,2))
                return res.status(200).json(newexpense)
            } 
            return res.status(400).json({message:`Body shouldn't be empty`})
        }catch(err){
            next(err)
        }
    },
    update:async function(req,res,next){
        try{
            const {id}=req.params
            const data=req.body
            const expenses=JSON.parse(await fs.readFile(dbPath,"utf-8"))
            const expenseIndex=expenses.findIndex((expense)=>expense.id===+id)
            if(expenseIndex===-1){
                return res.status(400).json({message:`${id} expense not found`})
            }
            const expense=expenses[expenseIndex]
            const updatedExpense={...expense,...data}
            expenses[expenseIndex]=updatedExpense
            await fs.writeFile(dbPath,JSON.stringify(expenses,null,2))
            return res.status(200).json(updatedExpense)

        }catch(err){
            next(err)
        }
    },
    delete:async function(req,res,next){
        try{
            const {id}=req.params
            const expenses=JSON.parse(await fs.readFile(dbPath,"utf-8"))
            const expenseIndex=expenses.findIndex((expense)=>expense.id===+id)
            if(expenseIndex===-1) return res.status(400).json({message:`${id} not found`})

            expenses.splice(expenseIndex,1)
            await fs.writeFile(dbPath,JSON.stringify(expenses,null,2))
            return res.status(200).json({message:`${id} expense deleted`})
        }catch(err){
            next(err)
        }
    },
    getAll:async function(req,res,next){
        try{   
            const expenses=await fs .readFile(dbPath,"utf-8")
            return res.status(200).json(JSON.parse(expenses))
        }catch(err){
            next(err)
        }
    },
    getOne:async function(req,res,next){
        try{
            const {id}=req.params
            const expenses=JSON.parse(await fs.readFile(dbPath,"utf-8"))
            const expenseIndex=expenses.findIndex((expense)=>expense.id===+id)
            if(expenseIndex===-1) return res.status(400).json({message:`${id} not found`})
            
            const expense=expenses[expenseIndex]
            return res.status(200).json(expense)
        }catch(err){
            next(err)
        }
    }
}