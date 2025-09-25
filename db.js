import fs from "node:fs/promises"

const booksfilepath="./database/books.json"

export async function getallbooks(){
    try{
        const data=await fs.readFile(booksfilepath,"utf-8")
        const books=JSON.parse(data)
        return books 
    }catch(err){
        console.log(err)
        throw new Error(err)
    }
}

export async function findbookbyid(id){
    try{
        const books = await getallbooks()
        const book=books.find((book)=>book.id=== id)
        return book
    }catch(err){
        throw new Error(err)
    }
}


export async function savebook(data){
    try{
        const books=await getallbooks()
        const book={id:Math.random().toString(36).substr(2,9),...data}
        books.push(book)
        await fs.writeFile(booksfilepath,JSON.stringify(books,null,2))
        return books
    }catch(err){
        throw new Error(err)
    }
}

export async function updatebook(id,data){
    try{
        const books=await getallbooks()
        const bookIndex=books.findIndex((book)=>book.id=== id)
        if(bookIndex=== -1){
            return {message:`${id} book not found`}
        }
        const book=books[bookIndex]
        const updatedbook={...book,...data,id}
        books[bookIndex]=updatedbook
        await fs.writeFile(booksfilepath,JSON.stringify(books,null,2))
        return updatedbook
    }catch(err){
        throw new Error
    }
}

export async function deletebook(id){
    try{
        const books=await getallbooks()
        const bookIndex=books.findIndex((book)=>book.id===id)
        if(bookIndex===-1){
            return {message:`${id} book not found`}
        }
        const book=books[bookIndex]
        books.splice(bookIndex,1)
        await fs.writeFile(booksfilepath,JSON.stringify(books,null,2))
        return {message:'book deleted',book}
    }catch(err){
        throw new Error(err.message)
    }
}