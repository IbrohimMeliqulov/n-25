import express from "express"
import  productRouter  from "./routes/products.routes.js"

const app = express()
// console.log(1);

app.use(express.json())

app.use("/products", productRouter)

app.listen(3000, () => {
    console.log("Server running onport 3000");
})