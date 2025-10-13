export default class BookService {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    getAllBooks() {
        return this.books;
    }

    findBookById(id) {
        return this.books.find(b => b.id === id);
    }

    async borrowBook(bookId, user) {
        return new Promise((resolve, reject) => {
            const book = this.findBookById(bookId);
            if (!book) {
                return reject(new Error("Book not found"));
            }
            if (book.isBorrowed) {
                return reject(new Error("Book is already borrowed"));
            }

            book.isBorrowed = true;
            user.borrowedBooks.push(book);
            resolve(`${user.name} borrowed "${book.title}"`);
        });
    }
 
    async returnBook(bookId, user) {
        return new Promise((resolve, reject) => {
            const bookIndex = user.borrowedBooks.findIndex(b => b.id === bookId);
            if (bookIndex === -1) {
                return reject(new Error("User doesn't have this book"));
            }

            const book = user.borrowedBooks[bookIndex];
            book.isBorrowed = false;

            user.borrowedBooks.splice(bookIndex, 1);

            resolve(`${user.name} returned "${book.title}"`);
        });
    }
}
