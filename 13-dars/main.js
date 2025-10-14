// class Player{
//     constructor(name,health,weapon){
//         this.name=name
//         this.health=health
//         this.weapon=weapon
//     }

//     takeDamage(amount){
//         this.health-=amount
//         console.log(
//             `${this.name} ${amount} zarar oldi. Qolgan sog'ligi: ${this.health}`
//         )
//         if(this.health<=8){
//             console.log(`${this.name} o'yindan chiqdi`)
//         }
//     }

//     attack(target){
//         console.log(`${this.name} ${target.name} ga hujum qilmoqda...`)
//         // this.weapon.shoot(target)
//     }

//     reloadWeapon(amount){
//         this.weapon.reload(amount)
//     }
// }


// const person=new Player("Ibrohim",100,"Kalashnikov")
// console.log(person.takeDamage(45))
// console.log(person.attack("Behzodbek"))
// console.log(person.reloadWeapon(45))










// class Terrorist extends Player{
//     constructor(name,weapon){
//         super(name,100,weapon)
//         this.team="Terrorist"
//     }
//     plantBomb(){
//         console.log(`${this.name} bomba o'rnatmoqda`)
//     }
// }
// const person1=new Terrorist("Bekzodbek","kalashnikov")
// person1.plantBomb()



// class CounterTerrorist extends Player{
//     constructor(name,weapon){
//         super(name,100,weapon)
//             this.team="Counter-Terrorist"
//     }

//     defuseBomb(){
//         console.log(`${this.name} bombani difuz qilmoqda`)
//     }
// }

// const person2=new CounterTerrorist("Bekzodbek","kalashnikov")
// person2.defuseBomb()






// class Product{
//     constructor(name,type,price){
//         this.name=name
//         this.type=type
//         this.price=price
//     }
//     formatted(){
//         console.log(`${this.name} ${this.type} ${this.price} ${this.size}`)
//     }
// }

// class Shoes extends Product{
//     constructor(name,price,size){
//         super(name,"shoes",price)
//         this.size=size
//     }
// }


// const nike=new Shoes("Nike",10000,33)

// nike.formatted()



//first equation
// class Product{
//     static count_prodcut=0
//     static total_price=0
//     constructor(id,name,price){
//         this.id=id
//         this.name=name
//         this.price=price
//         Product.count_prodcut+=1
//         Product.total_price+=this.price
//     }
//     static totalPrice(){
//         return Product.total_price
//     }
// }


// const product=new Product(1,"kartoshka",14500)
// const product1=new Product(2,"olma",2500)
// console.log(Product.totalPrice())



//second equation
// class Point{
//     constructor(x,y){
//         this.x=x
//         this.y=y
//     }
//     static distance(p1,p2){
//         const d=Math.sqrt((p2.x-p1.x)**2+(p2.y-p1.y)**2)
//         return d
//     }

// }



// let p1=new Point(5,5)
// let p2=new Point(9,8)
// console.log(Point.distance(p1,p2))




//third problem
// class University{
//     static departments=[]
//     constructor(name){
//         this.name=name
//         University.departments.push(this.name)
//     }
//     remove_departments(){
//         if(University.departments.includes(this.name)){
//             let index=University.departments.indexOf(this.name)
//             University.departments.splice(index,1)
//         }else{
//             return "Department not found"
//         }
//     }
//     get all(){
//         return University.departments
//     }
// }




// const b1=new University("Management")
// const b2=new University("Accounting")
// const b3=new University("Finance")
// const b4=new University("Quant Physics")
// const b5=new University("Mathematics")
// b1.remove_departments()
// b3.remove_departments()
// console.log(University.departments)



// //fourth problem


function calculateWorkingHours(starting_point,ending_point){
    let first=starting_point.split(':')
    // console.log(first)
    let second=ending_point.split(':')
    // console.log(second[0])
    if(Number(second[0])>Number(first[0])){
        let natija=Number(second[0])-Number(first[0])
        let natija1=Number(second[1])-Number(first[1])
        return `Ish vaqti:${natija} soat ${natija1} daqiqa`
    }else{
        return "Xato: tugash vaqti boshlanish vaqtidan oldin bo'lishi mumkin emas"
    }

}



let starting="10:00"
let ending="17:30"
console.log(calculateWorkingHours(starting,ending))



function findCommonPairs(jsonData1,jsonData2,obj){  
    for(let x in jsonData1){
        if(jsonData1[x]==Object){
            findCommonPairs(jsonData1,jsonData2){
                
            }
        }
    }
}




const jsonData1 = {
    user: {
    name: "Ali",
    age: 25,
    address: {
      city: "Tashkent",
      zip: "100000"
    }
  },
  active: true
};

const jsonData2 = {
  user: {
  name: "Ali",
  age: 30,
      address: {
        city: "Tashkent",
        zip: "200000"
      }
    },
  active: true
};
let obj={}
console.log(findCommonPairs(jsonData1,jsonData2,obj))