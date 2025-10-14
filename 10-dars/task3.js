function removeBrackets(arr,count){
    let result=[]
    for(let i=0;i<arr.length-1;i++){
        // console.log(arr[i])
        result.push(arr[i])
    }
    let oxirgi=arr.pop()
    // console.log(oxirgi)
    for(let i=0;i<oxirgi.length-1;i++){
        // console.log(oxirgi[i])
        result.push(oxirgi[i])
    }
    let boshi=oxirgi.pop()
    // console.log(boshi)
    for(let i=0;i<boshi.length-1;i++){
        // console.log(boshi[i])
        result.push(boshi[i])
    }
    let yana=boshi.pop()
    for(let i=0;i<yana.length-1;i++){
        // console.log(yana[i])
        result.push(yana[i])
    }
    // console.log(result)
    let n=yana.pop()
    for(let i=0;i<n.length;i++){
        // console.log(n[i])
        result.push(n[i])
    }
    return result
}


let arr = [1, 2, 3, [4, 5, [6, true, [8, [9, "hello", "world"]]]]]
let count = 3
console.log(removeBrackets(arr,count))



