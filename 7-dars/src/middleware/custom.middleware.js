import { Router } from "express";

const router=Router()

router.use((req,res,next)=>{
    if(req.url.startsWith("/block")){
        res.send("block")
    }
    console.log({
        mehtod:req.method,
        url:req.url
    })
    next()
})
export default router