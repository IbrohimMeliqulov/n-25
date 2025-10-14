let book={
    title:"The Lord of the Rings",
    author:"J.R.R.Tolkien"
}

function infO(year){
    console.log(`${this.title} was written by ${this.author} and was released in ${year} year`)
}


// infO.apply(book,["2001"])
infO.call(book,2001)
// const result=infO.bind(book)
// result()