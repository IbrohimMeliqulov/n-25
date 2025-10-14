// function countUniqueChars(str){
//     const obj={}
//     for(let i of str){
//         if(i in obj){
//             obj[i]+=1
//         }else{
//             obj[i]=1
//         }
//     }
//     let count=0
//     for(let key in obj){
//         if(obj[key]==1){
//             count+=1
//         }
//     }
//     return count


//     let result=[]
//     for(let i of str){
//         result.push(i)
//     }
//     console.log(result)

//     const set=new Set(result)
//     console.log(set)
// }



// console.log(countUniqueChars("javascript"))
// console.log(countUniqueChars("hello"))




// function checkArmstrongNumber(num) {
//     let natija=0
//     let m=num
//     while(num>0){
//         let raqam=parseInt(num%10)
//         natija+=raqam**3
//         num=Math.floor(num/10)
//     }
//     console.log(natija)
// }




// let num=371
// checkArmstrongNumber(num)



// function * generatorSequence(){
//     yield 1
//     yield 2
//     yield 3
// }

// const generator=generatorSequence()
// console.log(generator.next().value)
// console.log(generator.next().value)
// console.log(generator.next().value)






// // // Create an Array
// // const fruits = [
// //   {name:"apples", quantity:300},
// //   {name:"bananas", quantity:500},
// //   {name:"oranges", quantity:200},
// //   {name:"kiwi", quantity:150}
// // ];

// // // Callback function to Group Elements
// // function myCallback({ quantity }) {
// //   return quantity > 200 ? "ok" : "low";
// // }

// // // Group by Quantity
// // const result = Map.groupBy(fruits, myCallback);
// // console.log(result)




// let john = { name: "John" };

// // for every user, let's store their visits count
// let visitsCountMap = new Map();

// // john is the key for the map
// visitsCountMap.set(john, 123);

// console.log( visitsCountMap.get(john) ); // 123




// let obj = {
//   name: "John",
//   age: 30
// };

// let map = new Map(Object.entries(obj));

// console.log( map.get('name') ); // John




let obj = {
  name: "John",
  age: 30
};

let map = new Map(Object.entries(obj));

console.log( map.get('') ); // John