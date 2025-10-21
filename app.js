import express from "express"
import mongoose from "mongoose"
import MainRouter from "./routes/main.routes.js"

const app=express()
app.use(express.json())
const PORT=3000

app.use('/',MainRouter)
 
async function bootstarp(){
    try{
        await mongoose.connect("mongodb://localhost:27017")
        console.log("connected to mongodb successfully")
        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`)
        })
    }catch(err){
        console.log(err)
    }
}

bootstarp()