// let my_array = [64, 34, 25, 12, 22, 11, 90, 5]

// const len=my_array.length
// for(let i=0;i<len;i++){
//     for(let j=0;j<len;j++){
//         if(my_array[j]>my_array[j+1]){
//             const temp=my_array[j]
//             my_array[j]=my_array[j+1]
//             my_array[j+1]=temp
//         }
//     }
// }
// console.log(my_array)



// let date=new Date("1970.10.08")
// console.log(date.getDay()-1)


// let my=new Date("2003.09.28")

// console.log(my.getDay())


// function outerFunction(){
//     let count=0

//     function incrementFunc(){
//         count++
//         console.log(count)
//     }
//     function dicrementFunc(){
//         count--
//         console.log(count)
//     }
//     return {incrementFunc,dicrementFunc}
// }




// const result=outerFunction()


// console.log(result.incrementFunc())
// console.log(result.incrementFunc())
// console.log(result.incrementFunc())


// console.log(result.dicrementFunc())
// let text = "Visit Microsoft!";
// let result = text.replace(/Microsoft/i, "W3Schools");
// console.log(result)


// let text = "Is this all there is?";
// const pattern = /is/g;

// let result = text.match(pattern);
// console.log(result)


// let text = "Give 100%!";
// const pattern = /\d/g;

// let result = text.match(pattern);

// console.log(result)

// let text = "Give 100%!";
// const pattern = /\w/g;

// let result = text.match(pattern);
// console.log(result)



function numInStr(arr){
    let result=[]
    for(let x of arr){
        const pattern=/[0-9]/g;
        if(x.match(pattern)){
            console.log(x)
            result.push(x)        
        }
    }
    return result
}


console.log(numInStr(["1a", "a", "2b", "b"]))