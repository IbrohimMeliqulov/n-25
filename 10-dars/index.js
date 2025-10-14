// const username="Peter"

// function calcAge(birthyear){
//     const currentYear=2021
//     const age=currentYear-birthyear



//     if(age<=60){
//         var working=true
//         const message=`Peter is still employed`
//         console.log(message)
//     }



//     function yearsToRetire(){
//         const retirement=60-age
//         console.log(`${username} will be ready in ${retirement} years!`)
//     }
    
    
//     yearsToRetire()
// }

// calcAge(1975)



// const numbers=[1,2,2,3,4,4,5]
// const uniqueNumbers=[...new Set(numbers)]
// console.log(uniqueNumbers)
// const set=new Set()
// console.log(typeof set)


// const result=uniqueNumbers.forEach((value)=>{
//     console.log(value)
// })




// const map=new Map([
//     ["a",1],
//     ["b",2],
//     ["c",3]
// ])

// for(const [key,value] of map){
//     console.log(`${key}: ${value}`)
// }


// const set=new Set(["x","y","z"])
// for(const value of set){
//     console.log(value)
// }


// function hashtag(str){
//     const n=new Map()
//     for(let i of str){
//         if(i in n){
//             n[i]+=1
//         }else{
//             n[i]=1
//         }
//     }
//     console.log(n)
// }



// let str="hello"
// console.log(hashtag(str))



const text="hello world hello everyone"
const words=text.split(" ")
const wordFrequency=new Map()


words.forEach((word)=>{
    wordFrequency.set(word,(wordFrequency.get(word) || 0)+1)
})
console.log(wordFrequency)