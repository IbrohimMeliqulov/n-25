import express, { urlencoded } from 'express'
import MovieRouter from "./router/movie.route.js"


const app=express()

app.use(express.json())
app.use(urlencoded({extended:true}))


app.use("/movies",MovieRouter)


const PORT=process.env.PORT ||3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})