// let L=Number(prompt("uzunlikni santimetrda kiriting: 1m=100cm "))
// console.log(L/100)


// let M=Number(prompt("Og'irlik uchun raqam kiriting: 1t=1000kg"))
// console.log(M/1000)


// let F=Number(prompt("Fayl hajmi uchun son kiriting: 1Kb=1024bayt"))
// console.log(parseInt(F/1024))


// let A=Number(prompt("A uchun son kiriting: "))
// let B=Number(prompt("B uchun son kiriting: "))
// if(A>B){
//     console.log(parseInt(A/B))
// }else{
//     console.log("A uchun kichkina son kiritdingiz")
// }

// let n=Number(prompt("Enter a number:"))
// console.log(n%10)
// console.log(parseInt(n/10))


// let number=Number(prompt("Ikki xonali son kiriting: "))
// let a=number%10
// let b=parseInt(number/10)
// console.log(a+b)


// let number1=Number(prompt("Ikki xonali son kiriting: "))
// let a1=number1%10
// let b1=parseInt(number1/10)
// console.log((a1*10)+b1)


// let number2=Number(prompt("Uch xonali son kiriting: "))
// let a2=number2/100
// console.log(parseInt(a2))

// let number3=Number(prompt("Uch xonali son kiriting: "))
// let a3=number3%10
// let b2=parseInt(number3/10)
// console.log(`Birliklar xonasi ${a3} O'nliklar xonasi ${b2%10}`)

// let number4=Number(prompt("uch xonali son kiriting: "))
// console.log((number4%10)+(parseInt(number4/10)%10)+(parseInt(number4/100)))

// let number5=Number(prompt("uch xonali son kiriting: "))
// let a4=parseInt(number5/100)
// let b3=parseInt(number5/10)%10
// let c=number5%10
// console.log(`${c}${b3}${a4}`)


// let number6=Number(prompt("Uch xonali son kiriting: "))
// let a5=parseInt(number6/100)
// let b4=parseInt(number6/10)%10
// let c1=number6%10
// console.log(`${b4}${c1}${a5}`)



// let number7=Number(prompt("Uch xonali son kiriting: "))
// let a6=parseInt(number7/100)
// let b5=parseInt(number7/10)%10
// let c2=number7%10
// console.log(`${c2}${a6}${b5}`)




// let number8=Number(prompt("Uch xonali son kiriting: "))
// let a7=parseInt(number8/100)
// let b6=parseInt(number8/10)%10
// let c3=number8%10
// console.log(`${b6}${a7}${c3}`)



// function binarySearch(arr,target){
//     let leftIndex=0
//     let rightIndex=arr.length-1
//     while(leftIndex <= rightIndex){
//         let middleIndex=Math.floor((leftIndex+rightIndex)/2)
//         if(target===arr[middleIndex]){
//             return middleIndex
//         }
//         if(target<arr[middleIndex]){
//             rightIndex=middleIndex-1
//         }else{
//             leftIndex=middleIndex+1
//         }
//     }
//     return -1

// }



// arr=[-5,2,4,6,10],target=10
// console.log(binarySearch(arr,target))