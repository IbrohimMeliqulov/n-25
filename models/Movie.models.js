import {model,Schema} from "mongoose"

const movieSchema=new Schema({
    title:{type:String,required:true},
    year:{type:Number,required:true},
    genre:{type:String,required:true}
},{timestamps:true})

const MovieModel=model("movie",movieSchema)

export default MovieModel