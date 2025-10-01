export class BookService{
    constructor(){
        this.books=[]
    }
    addBook(book){
        const exist=this.books.filter(element=>element.id===book.id)
        if(exist){
            return "bu kitob mavjud"
        }else{
            return "kitob qo'shildi"
        }
    }
    getAllBooks(){
        // this.books.forEach((element)=>{
        //     console.log()
        // })
        return this.books
    }
    findBookById(id){
        this.books.forEach((element)=>{
            if(element.id===id){
                return element
            }
        })
    }
    borrowBook(bookId,user){
        const id=this.books.filter(element=>element.id===bookId)
        const borrow=this.books.filter(element.isBorrowed===false)
        return new Promise((resolve,reject)=>{
            if(id){
                if(borrow){
                    userservice.borrowedBooks.push({id,borrow})
                    console.log(resolve("Kitob topildi"))
                    this.books.forEach((element)=>{
                    if(element.id===id){
                        element.isBorrowed===true
                    }
                })
                }
            }else{
                console.log(reject("Xatolik yuz berdi"))
            }
        })
    }
    returnBook(bookId,user){
        const id=userservice.borrowedBooks.filter(element=>element.id===bookId)
        const exist=userservice.borrowedBooks.filter(element=>element.user===user)
        return new Promise((res,rej)=>{
            if(id && exist){
                return res
            }else{
                return rej
            }
        })
    }
}