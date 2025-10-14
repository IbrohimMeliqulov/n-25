// function selectionSort(arr){
//     let len=arr.length
//     for(let i=0;i<len;i++){
//         index=i
//         for(let j=i+1;j<len;j++){
//             if(arr[j]<arr[index]){
//                 index=j
//             }
        // }
        // if(index!=i){
        //     const temp=arr[index]
        //     arr[index]=arr[i]
        //     arr[i]=temp
        // }
//         [arr[i],arr[index]]=[arr[index],arr[i]]
//     }
//     return arr

// }

// let arr=[1,4,2,8,345,123,43,32,5643,63,123,43,2,55,1,234,92]
// const result=selectionSort(arr)
// console.log(result)
// console.log(arr)



// const arr=[2,0,4,9,14,23,7]
// const InsertionSort=arr=>{
//     for(let i=1;i<arr.length;i++){
//         console.log(arr[i])
//     }
// }
// console.log(InsertionSort(arr))

function moveZeroes(nums){
    // pass
    let count=0
    for(let i=0;i<nums.length;i++){
        if(i===0){
            count+=1
        }
    }
    console.log(count)
    const result=nums.filter((num)=>num>0)
    
    result.splice(result.length,0,0,0)
    console.log(result)
}




const nums = [0,1,0,3,12]
console.log(moveZeroes(nums))

// var mergeTwoLists = function(list1, list2) {
//     for(let i=0;i<list1.length;i++){
//         list2.push(list1[i])
//     }
//     list2.sort()
//     console.log(list2)
// };








let list1 = [1,2,4]
let list2 = [1,3,4]
console.log(mergeTwoLists(list1,list2))