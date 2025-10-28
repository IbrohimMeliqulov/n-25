import {Product} from './product.js'
import {ProductManager} from './ProductManager.js'

const p=new Product("Laptop",15000,"Elektronika")
const p1=new Product("Muzlatgich",18000,"Maishiy texnika")
const p2=new Product("Telefon",17500,"Elektronika")

console.log(p.getInfo())
// console.log(p1)

const m=new ProductManager()
m.addProduct(p)
m.addProduct(p1)
m.addProduct(p2)

console.log(m.getAllProducts())