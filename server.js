// const http=require("http")
// const fs=require("fs")

// const server=http.createServer((req,res)=>{
//     console.log(req.url,req.method)

//     res.setHeader("Content-Type","text/html")
    
    
//      let path="./views"

//     switch(req.url){
//         case '/':
//             path+="index.html"
//             res.statusCode=200
//             break
//         case "/about":
//             path+="about.html"
//             res.statusCode=200
//             break
//         default:
//             path+="404.html"
//             res.statusCode=404
//             break
//     }

//     fs.readFile(path,(err,data)=>{
//         if(err){
//             console.log(err)
//         }else{
//             // res.write(data)
//             res.end(data)
//         }
//     })


// })

// server.listen(3000,"localhost",()=>{
//     console.log("Listening for requests on part 3000")
// })




function Person(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

const member = new Person('Lydia', 'Hallie');
Person.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

console.log(member.getFullName());
