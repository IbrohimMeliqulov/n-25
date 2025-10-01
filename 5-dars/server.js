import http from "http"


const server=http.createServer((req,res)=>{
    const method=req.method

    if(method.toLocaleLowerCase()==='get'){
        res.writeHead(200,{"content-type":"text.plain"})
        res.write("Salom Dunyo")
        res.write("Hello..")
        res.end("get method")
        res.writeHead(200,{"content-type":"application/json"})
        // res.end(JSON.stringify({name:"ali",age:12}))
    }
})



server.listen(3000,()=>{
    console.log("Server running on port 4000")
})
