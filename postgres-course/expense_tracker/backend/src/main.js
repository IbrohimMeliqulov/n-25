import express from "express"
import { expenseRouter } from "./routes/expense.routes.js" 
import cors from "cors";

const app=express()
app.use(cors({origin: "http://127.0.0.1:5500"}));

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/expense",expenseRouter)

const PORT=process.env.PORT ||3000
app.use(cors());

app.get("/api/expense", (req, res) => {
  res.json({ msg: "CORS ishladi ✅" });
});


app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})