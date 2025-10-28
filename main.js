// import chalk from "chalk"

// const redStr=chalk.yellow(chalk.red("Salom bu qizil so'z"))

// console.log(redStr)




// function add(a,b){
//     while(b!=0){
//         let carry=a&b
//         a=a^b
//         b=carry<<1
//     }
//     return a
// }



// console.log(add(5,7))





function return1(str){
    return str.match(/\b\w+/g)

}

let str="I love JavaScript 101 and Regex!"
console.log(return1(str))



function return2(str){
    return str.match(/\b\w+/g)
}




let str2="Coding_is_fun, but hard sometimes."
console.log(return2(str2))