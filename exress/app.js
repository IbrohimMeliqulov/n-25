import express from "express"

const app=express()
app.use(express.json())
let products=[]
const PORT=process.env.PORT || 3000
    

app.get("/products",(req,res)=>{
    res.status(200).json(products)
})

app.post("/products",(req,res)=>{
    const {title,price,count}=req.body
    if(!title || !price || !count) return res.status(400).json({error:"title,price and count should be empty"})
    const newProduct={
        id:String(Date.now()),
        title,
        price,
        count
    }
    products.push(newProduct)
    return res.status(201).json(newProduct)
})

app.patch("/products/:id",(req,res)=>{
    const {id}=req.params
    const foundedProduct=products.find((p)=>p.id===id)
    if(!foundedProduct) return res.status(400).json({error:"Not found this product!"})

    Object.assign(foundedProduct,req.body)

    return res.status(200).json({message:"Successfully updated! "})
})

app.delete("/products/:id",(req,res)=>{
    const {id}=req.params
    const foundedProduct=products.find((p)=>p.id===id)
    if(!foundedProduct) return res.status(400).json({error:"Not found this product!"})
     
    products=products.filter((p)=>p.id!==id)
    
    return res.status(200).json({message:"Successfully updated! "})
})

app.listen(PORT,()=>{
    console.log(`Server runnig on port ${PORT}`)
})