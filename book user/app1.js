import { Book } from "./project/models/books.js";
import { User } from "./project/models/user.js";
import { BookService } from "./project/sevices/bookService.js";
import { UserService } from "./project/sevices/userService.js";



async function main(){
    
    const bookservice=new BookService()
    const userservice=new UserService()
    
    
    const book=new Book(1,"Lord of the Rings","J.R.R.Tolkien",2001)
    const book1=new Book(3,"O'tkan kunlar","Abdulla Qodiriy",1925,true)
    const book2=new Book(2,"Yulduzli Tunlar","Pirimqul Qodirov",2000,true)
    const book3=new Book(4,"Jannat Qidirganlar","Shuhrat",1968,true)

    bookservice.addBook(book)
    bookservice.addBook(book1)
    bookservice.addBook(book2)
    bookservice.addBook(book3)

    const user=new User(1,"Ibrohim")
    const user1=new User(2,"Behzodbek")

    userservice.addUser(user)
    userservice.addUser(user1)


    try{
        await 
    }catch(error){
        console.log(error)
    }






}