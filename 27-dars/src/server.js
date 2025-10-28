import express from "express"
import userRouter from "./routes/user.route.js"
import productRouter from "./routes/product.route.js"
import customMiddleware from "./middleware/custom.middleware.js"
const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(customMiddleware)
app.use("/users",userRouter)
app.use("/products",productRouter)


app.get("/",(req,res)=>{
    res.send("hello world")
})


app.get("/",(req,res)=>{
    res.status(404)
    res.send({message:"Router not found"})
})


const PORT=process.env.PORT || 4000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})