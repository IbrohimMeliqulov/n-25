import { add } from "./math/add.js";
import { div } from "./math/div.js";
import { sub } from "./math/sub.js";
import { mul } from "./math/mul.js";

const funtionaNmae=process.argv[2]

const valueA=parseInt(process.argv[3])
const valueB=parseInt(process.argv[4])

if(funtionaNmae=="add"){
    const result=add(valueA,valueB)
    console.log(result)
}else if(funtionaNmae=="div"){
    const result=div(valueA-valueB)
    console.log(result)
}else if(funtionaNmae=="sub"){
    const result=sub(valueA,valueB)
    console.log(result)
}else if(funtionaNmae=="mul"){
    const result=mul(valueA,valueB)
    console.log(result)
}