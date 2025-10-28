import { config } from "./config/";
import expres from "express"


const app=expres()
const PORT=config.app


app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})