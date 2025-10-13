// const fs=require("fs")

// fs.readFile("./docs//blog1.txt",(err,data)=>{
//     try{
//         console.log(data.toString())
//     }catch(err){
//         console.log(err)
//     }
// })

// console.log("last line")

// function WriteFile(path,data){
//     return new Promise((resolve,reject)=>{
//         fs.writeFile(path,data,(err)=>{
//             if(err){
//                 return reject("error occured")
//             }else{
//                 return resolve("file was written")
//             }
//         })
//     })
// }


// WriteFile("./docs/blog1.txt","Hello Anna")
// .then((err)=>{console.log(err)})
// .then((message)=>{console.log(message)})


// if(!fs.existsSync("./assets")){
//     fs.mkdir("./assets",(err)=>{
//         if(err){
//             console.log(err)
//         }
//         console.log("File was created")
//     })
// }else{
//     fs.rmdir("./assets",(err)=>{
//         if(err){
//             console.log(err)
//         }
//         console.log("folder deleted")
//     })
// }


//Deleting files

// if(fs.existsSync("./deleteme.txt")){
//     fs.unlink("./deleteme.txt",(err)=>{
//         if(err){
//             console.log(err)
//         }
//         console.log("file was deleted")
//     })
// }else{
//     console.log("File doesn/t exist ")
// }


// fs.rmdir()
// function doSomething(){
//     return 1+1
// }

// const test=new doSomething()
// if(doSomething.prototype==Object.getPrototypeOf(test)){
//     console.log("match")
// }


// function Taco(){
//     this.toppings=["chesse"]
// }

// Taco.prototype.make=function(){
//     console.log("Making a taco....")
// }
// let mytaco=new Taco()
// console.log(mytaco.make())



let teacher={
    name:"calub curry",
    teaching:["math","science"],
    sayhello:function(){
        let message=this.name+"teaches"
        this.teaching.forEach(function(e){
            message+=e+" "
        })
    return message
    }
}


let student={
    name:"peasent student",
    major:"English"
}

// console.log("taco" in teacher)

// console.log(teacher.name===undefined )


console.log("active" in teacher)
console.log(teacher.active!==undefined)
console.log(teacher.hasOwnProperty("name"))


let koala={}
console.log(koala.__proto__===Object.prototype)

Object.prototype.waffle="ashdjaskdak"

console.log(koala.waffle)