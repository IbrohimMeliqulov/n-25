// const user={
//     name:"Ali",
//     age:30,
//     email:"ali@example.com"
// }



// const {name, age, email}=user
// console.log(name)
// console.log(age)
// console.log(email)




// const arr=["red","yellow","Pink","green"]
// const [first,...others]=arr
// console.log(first)
// console.log(others)




// const point={x:10,y:20}

// const {x:horizontal,y:vertical}=point

// console.log(horizontal)
// console.log(vertical)




// const startDate=new Date("2003-09-28")
// const endDate=new Date()

// // console.log(endDate)
// const difftime=endDate-startDate
// const diffdays=difftime/(1000*60*60*24)

// console.log(`Farq ${parseInt(diffdays)} kun`)



// const person={
//     name:"Vali",
//     age:28,
//     skills:["Javascript","React","Node.js"]
// }

// const jsonString=JSON.stringify(person)

// console.log(jsonString)

// const jsonData=
// `{"name":"Vali","age":28,"skills":["Javascript","React","Node.js"]}`

// const person =JSON.parse(jsonData)

// console.log(person.name)
// console.log(person.skills)




// const user={
//     id:1,
//     name:"Ali",
//     address:{
//         city:"Toshkent",
//         street:"Amir Temur ko'chasi",
//     }
// }

// const {
//     name,
//     address:{city,street}
// }=user

// console.log(name)
// console.log(city)
// console.log(street)



// Create an Object
// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 50
// };

// // Destructuring
// let {firstName, lastName, country = "US"} = person;
// console.log(firstName)
// console.log(lastName)
// console.log(country)



// Create an Object
// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 50
// };

// // Destructuring
// let {lastName : name} = person;
// console.log(name)


// Create an Array
// const fruits = ["Bananas", "Oranges", "Apples", "Mangos"];

// // Destructuring
// let [fruit1, fruit2] = fruits;

// console.log(fruit1)
// console.log(fruit2)



// Create an Array
// const fruits = ["Bananas", "Oranges", "Apples", "Mangos"];

// // Destructuring
// let [fruit1,,,fruit2] = fruits;
// console.log(fruit1)
// console.log(fruit2)


// let firstName = "John";
// let lastName = "Doe";

// // Destructuring
// [firstName, lastName] = [lastName, firstName];

// console.log(firstName)
// console.log(lastName)


// function Person(first, last, age, eyecolor) {
//   this.firstName = first;
//   this.lastName = last;
//   this.age = age;
//   this.eyeColor = eyecolor;
// }

// Person.prototype.nationality = "English";

// console.log(Person.firstName)



// "employees":[
//   {"firstName":"John", "lastName":"Doe"},
//   {"firstName":"Anna", "lastName":"Smith"},
//   {"firstName":"Peter", "lastName":"Jones"}
// ]

// let text = '{ "employees" : [' +
// '{ "firstName":"John" , "lastName":"Doe" },' +
// '{ "firstName":"Anna" , "lastName":"Smith" },' +
// '{ "firstName":"Peter" , "lastName":"Jones" } ]}';

// let result=JSON.parse(text)
// console.log(result)


// const text = '["Ford", "BMW", "Audi", "Fiat"]';
// const myArr = JSON.parse(text);
// console.log(myArr)

// const obj = {name: "John", age: function () {return 30;}, city: "New York"};
// const myJSON = JSON.stringify(obj);
// console.log(myJSON)



var similarPairs = function(words) {
    let obj={}
    for(let x of words){
        let set=new Set(x)
        // console.log(x)
        let word=Array.from(set).sort().join('')
        // console.log(word)
        if(word in obj){
            obj[word]+=1
        }else{
            obj[word]=1
        }
    }
    let count=0
    for(let key  in obj){
        if(obj[key]>1){
            count+=(obj[key]*(obj[key]-1))/2
        }
    }
    return count
};


var similarPairs = function(words) {
    let obj={}
    for(let x of words){
        let set=new Set(x)

        let word=Array.from(set).sort().join('')
        if(word in obj){
            obj[word]+=1
        }else{
            obj[word]=1
        }
    }
    let count=0
    for(let key in obj){
        if(obj[key]>1){
            count+=(obj[key]*(obj[key]-1))/2
        }
    }
    return count
}



let words = ["aabb","ab","ba"]
console.log(similarPairs(words))
