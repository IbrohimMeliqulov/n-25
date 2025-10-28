const movies=[
    {id:Math.random.toString(36).substr(2,9),title:"Hacksaw Ridge",year:2010,genre:"drama"}
]

// console.log(movies)
export function getallmovies(req,res){
    const {title,genre,page,limit}=req.query
    let result=movies

    const pageNum=Number(page)
    const limitNum=Number(limit)
    if(title){
        result=result.filter((movie)=>movie.title.toLowerCase().includes(title.toLowerCase()))
    }
    if(genre){
        result=result.filter((movie)=>movie.genre.toLowerCase().includes(genre.toLowerCase()))
    }
    const startIndex=(pageNum-1)*limitNum
    const endIndex=pageNum*limitNum
    const paginatedMovies=result.slice(startIndex,endIndex)
    res.status(200).json({
        total:result.length,
        page:pageNum,
        limit:limitNum,
        data:result,
        pagination:paginatedMovies
    })

}


export function Createmovie(req,res){
    const {title,year,genre}=req.body
    if(!title || !year || !genre) return res.status(400).json({message:"empty data"})
    
    const newmovie={
        id:movies.length+1,
        title,
        year,
        genre
    }

    movies.push(newmovie)
    res.status(201).json(newmovie)
}


export function Updatemovie(req,res){
    const {id}=req.params
    const data=res.params
    const movieIndex=movies.findIndex((movie)=>movie.id===+id)
    if(!movieIndex) return res.status(400).json({message:`${id} not found`})

    const movie=movies[movieIndex]
    let updatedmovie=data
    updatedmovie={...movie,...data,id}
    res.status(201).json({message:`${id} movie updated`})
}


export function deletemovie(req,res){
    const {id}=req.params
    const movieIndex=movies.findIndex((movie)=>movie.id===+id)
    if(!movieIndex) return res.status(400).json({message:`${id } not found`})
    
    const movie=movies[movieIndex]
    movies.splice(movieIndex,1)
    res.status(200).json({message:`${id} movie deleted`})
}