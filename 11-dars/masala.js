const books=new Map([
    ["The Lord of the Rings",{author:"J.J.Tolkin",price:45800,count:12}],
    ["1984",{author:"George Orwell",price:12500,count:15}],
])




function addBook(name,author,price,count){
    if(books.has(name)){
        let book=books.get(name)
        book.count=1
    }else{
        books.set(name,{author,price,count})
    }
}

function sellBook(name,quantity){
    let count=books.has(name)
    if(count){
        let book=books.get(name)
        if(book.count===quantity){
            book.count=book.count-quantity
            return "Kitob soni yetarli"
        }
    }else{
        return false
    }

}



function showBooks(){
    let values=books.entries()
    for(let x of values){
        // console.log(x[0] , x[1])
    }
}

function mostExpensive(){
    let values=
        console.log(values)
}


// console.log(addBook("Pop","Jonathan",45000,10))
// console.log(sellBook("1984",10))
console.log(showBooks())
console.log(mostExpensive())