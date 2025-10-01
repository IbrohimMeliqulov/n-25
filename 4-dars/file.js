import fs from "fs"
import  emit  from "process"
import  EventEmitter  from "stream"
// import es from "event"

// fs.readFile("./example.txt","utf-8",(err,data)=>{
//     if(err){
//         console.log(err)
//         return 
//     }
//     console.log(data)
// })
// const natija=fs.readFileSync("./example.txt",{encoding:"utf-8"})
// console.log(natija)


// fs.stat("./example.txt",(err,data)=>{
//     if(err){
//         console.error(err)
//         return 
//     }
//     console.log(data)
// })



// const fsPromises=fs.promises
// (async()=>{
//     try{
//         await fsPromises.writeFile("example.txt","Promise asosida yozilgan matn","utf8")
//         const data=await fsPromises.readFile("example.txt","utf8")
//         console.log("Fayl mazmuni:",data)
//     }catch(err){
//         console.error("Xato",err)
//         console.log(message)
//     }
// })()



// fs.readdir("../",(err,files)=>{
//     if(err) console.error(err)
//     files.forEach((file)=>{
//         console.log({file,isFolder})
//     })
// })


const emitter=new EventEmitter()

emitter.on("message",(xabar)=>{
    console.log("Yangi xabar:",xabar)
})

emitter.emit("message","Assalomu alaykum")