let arr=[1,4,2,8,345,123,43,32,5643,63,123,43,2,55,1,234,92]


const bubblesort=arr=>{
    let len=arr.length
    for(let i=0;i<len;i++){
        for(let j=0;j<len;j++){
            if(arr[j]>arr[j+1]){
                const temp=arr[j+1]
                arr[j+1]=arr[j]
                arr[j]=temp
            }
        }
    }
    return arr
}



const insertionsort=arr=>{
    let n=arr.length
    for(let i=0;i<n;i++){
        let index=i
        for(let j=i+1;j<n;j++){
            if(arr[j]<arr[index]){
                index=j
            }
        }
        [arr[index],arr[i]]=[arr[i],arr[index]]
    }
    return arr
}



// console.log(bubblesort(arr))
console.log(insertionsort(arr))




nums=[0,1,0,3,12]
console.log([]+[])