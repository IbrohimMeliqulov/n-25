//first problem
class Product{
    constructor(id,name,price){
        this.id=id
        this.name=name
        this.price=price
    }
}


p1=new Product(1,"kartoshka",15000)
p2=new Product(2,"olma",14500)
p3=new Product(3,"piyoz",12000)
p4=new Product(4,"limon",25000)
p5=new Product(5,"pomidor",12000)
p6=new Product(6,"ananas",17000)

class Cart{
    constructor(){
        this.products=[]
    }
    addProduct(product){
        if(this.products.includes(product)){
            console.log("bu mahsulot allaqachon cartda mavjud")
        }else{
            this.products.push(product)
        }
        
    }
    removeProduct(id){
        this.products=this.products.filter(element=>element.id!==id)
    }
    getTotalPrice(){
        let count=0
        this.products.forEach((element)=>{
            // console.log(element.price)
            count+=element.price
        })
        console.log(count)
    }
    getProductCount(){
        console.log(this.products.length)
    }
    clearCart(){
        this.products=[]
    }
    getAllProducts(){
        this.products.forEach((element)=>{
            console.log(`${element.id} ${element.name} ${element.price}`)
        })
    }
    findTheMostExpensiveProduct(){
        let narx=0
        for(let x of this.products){
            if(x.price>narx){
                narx=x.price
            }   
        }
        console.log(`The most expensive one is ${narx}`)
    }
    searchProducts(name){
        this.products.forEach((element)=>{
            if(element.name.includes(name)){
                console.log(`${element.id} ${element.name} ${element.price}`)
            }
        })
    }
}




const c=new Cart()
c.addProduct(p1)
c.addProduct(p2)
c.addProduct(p3)
c.addProduct(p4)
c.addProduct(p5)
c.addProduct(p6)


c.removeProduct(4)

c.getTotalPrice()

c.getProductCount()

c.getAllProducts()

c.findTheMostExpensiveProduct()

c.searchProducts('a')

c.clearCart()