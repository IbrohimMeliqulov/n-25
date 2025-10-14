//first problem
function filterUserByAge(arr) {
    let date=new Date()
    let year=date.getFullYear()
    console.log(year);
    
    // let result=[]
    // for(let x of arr){
    //     if(year-x.year>=18 && year-x.year<=35){
    //         result.push(x)
    //     }
    // }
    // return result
    let result=[]
    arr.forEach((element)=>{
        console.log(element)
        if((year-element.year)>=18 && (year-element.year)<=35){
            result.push(element)
        }
    })
    return result
}



const users = [
     { name: "Alice", year: 2002},
     { name: "Bob", year: 1990},
     { name: "Charlie", year: 2008},
     { name: "David", year: 2010},
];
console.log(filterUserByAge(users))