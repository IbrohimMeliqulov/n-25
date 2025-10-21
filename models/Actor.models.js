import {model,Schema} from "mongoose"

const actorSchema=new Schema({
    name:{type:String,required:true},
    age:{type:Number,required:true},
    movieId:[{type:Schema.Types.ObjectId,ref:'movie'}]
},{timestamps:true})


const ActorModel=model("actor",actorSchema)
export default ActorModel