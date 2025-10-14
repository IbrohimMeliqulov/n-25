// const buttonElement=document.querySelector("button")
const buttonToogleEl=document.querySelector("#toogle_mode")

// console.log(buttonElement)

buttonToogleEl.addEventListener("click",(a)=>{
    if(buttonToogleEl.textContent.toLocaleLowerCase()=='tun'){
        buttonToogleEl.textContent="Kun"
        document.body.style.backgroundColor="#555"
        document.body.style.color="#fff"
    }else{
        buttonToogleEl.textContent="Tun"
        document.body.style.backgroundColor="#fff"
        document.body.style.color="#555"
    }
})



// buttonElement.addEventListener("click",(e)=>{
//     console.log("clicked",e)
// })


// const callback=()