import Book from "./models/book.js";
import User from "./models/user.js";
import BookService from "./services/bookService.js";
import UserService from "./services/userService.js";

async function main() {
  const bookService = new BookService();
  const userService = new UserService();

  try {
    const user1 = new User(1, "Alex");
    const user2 = new User(2, "John");

    userService.addUser(user1);
    userService.addUser(user2);

    const book1 = new Book(1, "War and Peace", "Leo Tolstoy", 1869);
    const book2 = new Book(2, "1984", "George Orwell", 1949);
    const book3 = new Book(3, "The Great Gatsby", "F. Scott Fitzgerald", 1925);

    bookService.addBook(book1);
    bookService.addBook(book2);
    bookService.addBook(book3);

    console.log(await bookService.borrowBook(1, user1));
    console.log(await bookService.borrowBook(2, user2));

    try {
      console.log(await bookService.borrowBook(1, user2));
    } catch (err) {
      console.error("Error:", err.message);
    }

    console.log(await bookService.returnBook(1, user1));

    try {
      console.log(await bookService.returnBook(5, user1));
    } catch (err) {
      console.error("Error:", err.message);
    }

    console.log("All Books:", bookService.getAllBooks());
    console.log("All Users:", userService.getAllUsers());

  } catch (error) {
    console.error("Xatolik:", error.message);
  }
}

main();
