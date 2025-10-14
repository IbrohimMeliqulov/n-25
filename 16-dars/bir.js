// console.log('start')

// const promise=new Promise((resolve,reject)=>{
//     console.log(1)
//     resolve("Hello World,bitch")
// })

// promise.then(res=>{
//     console.log(res)
// })

// console.log('end')





const url="https://jsonplaceholder.typicode.com/users"


const response=fetch(url)

// response.then((data)=>{
//     const users=data.json()
//     console.log(users)

//     users.then((data)=>{
//         console.log(data)
//     })
// })





async function getdata(){
    try{
        const response=await fetch(url)
        const data=await response.json()
        console.log(data)
    }catch(err){
        console.log(err)
    }
}

getdata()