export class Product{
    constructor(name,price,category){
        this.name=name
        this.price=price
        this.category=category
    }
    getInfo(){
        // let obj={
        //     nomi:this.name,
        //     narxi:this.price,
        //     kategoriya:this.category
        // }
        return `${this.name} ${this.price} ${this.category}`
    }
}