// let obj={
//     name:"ali",
//     age:30
// }
// const id=Date.now()
// console.log(id)
// let arr=[]
// arr.push({id,...obj})
// for(let x of arr){
//     console.log(x.)
// }





export class ProductManager{
    constructor(){
        this.products=[]
    }
    addProduct(product){
        for(let x of this.products){
            if(x.name===product){
                console.log("Bu mahsulot allaqachon mavjud")
            }
        }
        const id=Date.now()
        this.products.push({id,...product})
        // console.log(this.products)
    }
    getAllProducts(){
        this.products.forEach((product)=>{
            console.log(`${product.id} ${product.name} ${product.price} ${product.category}`)
        })
    }
    findProductById(id){
        for(let x of this.products){
            if(x.id===id){
                console.log(`${x}`)   
            }
        }
    }
    deleteProduct(id){
        this.products=this.products.filter(x=>x.id!==id)    
    }
}