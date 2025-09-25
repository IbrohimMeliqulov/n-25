import express, { json } from "express"
import { getallbooks,findbookbyid,savebook,updatebook,deletebook } from "./db.js"




const app=express()

app.use(express.json()) //middleware

app.get("/books", async (req,res)=>{
    const books=await getallbooks()
    res.send(books)
})



app.get("/books/:id",async(req,res)=>{
    const {id}=req.params
    const book=await findbookbyid(id)
    if(!book){
        return res.status(404).json({message:`${id} Book not found`})
    }
    res.send(book)
})


app.post("/books",async(req,res)=>{
    try{
        const data=req.body
        const books=await savebook(data)
        res.status(201,json(books))
    }catch(err){
        return res.status(404).json({message:"Invalid json"})
    }
})

app.put("/books/:id",async(req,res)=>{
    const {id}=req.params
    const data=req.body
    try{
        const book=await updatebook(id,data)
        res.send(book)
    }catch(err){
        throw new Error(err)
    }
    
})


app.delete("/books/:id",async(req,res)=>{
    const {id}=req.params
    try{
        const book=await deletebook(id)
        res.send(book)
    }catch(err){
        throw new Error(err)
    }
    
})


app.listen(3200,()=>{
    console.log("server is running on port 3200")
})
