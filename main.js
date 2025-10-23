import express from "express"
import mainRouter from "./routes/main.routes.js";


let app = express()
app.use(express.json())

app.use("/api", mainRouter)

app.listen(3000, () => {
    console.log('Server started on port 3000');
});
