function processNumbers(arr){
    const result=arr
    .filter((number)=>number>=0)
    .map((number)=>number*2)
    return result
}




let arr=[1, 2, -3, 4, -5, 8, 0, -9]
console.log(processNumbers(arr))