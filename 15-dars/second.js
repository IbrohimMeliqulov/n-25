class Movie{
    constructor(id,title,genre,duration,rating=0){
        this.id=id
        this.title=title
        this.genre=genre
        this.duration=duration
        this.rating=rating
    }
}

m1=new Movie(1,"8 mile","drama",1.50,8)
m2=new Movie(2,"Harry Potter","mystery",2.20,5)
m3=new Movie(3,"Avengers","action",2.50,7)
m4=new Movie(4,"Captain America","fantasy",1.50,6)
m5=new Movie(5,"Hacksaw Ridge","drama",2.15,8)
m6=new Movie(6,"Iron Man","fantasy",1.50)
m7=new Movie(7,"Jurassic World","mystery",2.45,8)

class Cinema{
    constructor(){
        this.movies=[]
    }
    addMovie(movie){
        if(this.movies.includes(movie)){
            console.log("Bu kino allaqachon ro'yxatda mavjud")
        }else{
            this.movies.push(movie)
            console.log("Muvaffaqiyatli qo'shildi")
        }
    }
    findByGenre(genre){
        this.movies.forEach((element)=>{
            if(element.genre===genre){
                console.log(`${element.id} ${element.title} ${element.genre} ${element.duration} ${element.rating}`)
            }
        })
    }
    longestMovie(){
        let m=0
        let result=''
        this.movies.forEach((element)=>{
            if(m<element.duration){
                m=element.duration
                result=element.title
            }
        })
        console.log(`The longest movie: ${result} and duration :${m}`)
    }
    shortestMovie(){
        let m=2
        let result=''
        this.movies.forEach((element)=>{
            if(m>element.duration){
                m=element.duration
                result=element.title
            }
        })
        console.log(`The shortest movie is :${result} and duration ${m}`)
    }
    highestRatedMovie(){
        let max=0
        this.movies.forEach((element)=>{
            if(max<element.rating){
                max=element.rating
            }
        })
        this.movies.forEach((element)=>{
            if(element.rating===max){
                console.log(element)
            }
        })
    }
    listMovies(){
        this.movies.forEach((element)=>{
            console.log(`${element.id} ${element.title} ${element.genre} ${element.duration} ${element.rating}`)
        })
    }
    clearCinema(){
        this.movies=[]
    }
    searchByTitle(keyword){ 
        this.movies.forEach((element)=>{
            if(element.title.includes(keyword)){
                console.log(element)
            }
        })
    }
}


c=new Cinema()

c.addMovie(m1)
c.addMovie(m2)
c.addMovie(m3)
c.addMovie(m4)
c.addMovie(m5)
c.addMovie(m6)
c.addMovie(m7)

c.findByGenre("drama")
c.findByGenre("action")

c.longestMovie()

c.shortestMovie()

c.highestRatedMovie()

c.listMovies()

c.searchByTitle('my')

c.clearCinema()