const title=document.getElementById("title")
const price=document.getElementById("price")
const amount=document.getElementById("amount")
const description=document.getElementById("description")
const form=document.getElementById("form_wrapper")
const productWrapper=document.getElementById("productWrapper")


const products=[]

form.addEventListener("submit",(event)=>{
    event.preventDefault()

    const titleValue=title.value
    const priceValue=price.value
    const amountValue=price.value
    const descriptionValue=description.value

    products.push({
        title:titleValue,
        price:priceValue,
        amount:amountValue,
        description:descriptionValue
        /*title:title.value,
        price:price.value,
        amount:amount.value,
        description:description.value

        */

    })


    // console.log(products)
    productWrapper.innerHTML=""

    products.forEach((product)=>{
        productWrapper.innerHTML+=`
            <div class="card_wrapper">
                <img src="./assests/watch.jpg" alt="">    
                <strong>Title:${product.title}</strong>
                <strong>Price:${product.price}</strong>
                <strong>Amount:${product.amount}</strong>
                <strong>Description:${product.description}</strong>
            </div>    
        `
    })


})