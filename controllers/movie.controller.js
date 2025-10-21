import MovieModel from "../models/Movie.models.js";


export const movieController={
    create:async function(req,res){
        try{
            const movie=await MovieModel.create(req.body)
            return res.status(201).send({
                message:"successfully created",
                data:movie
            })
        }catch(err){
            console.log(err)
        }
    },
    getAllMovies:async function(req,res){
        try{
            const movies=await MovieModel.find()
            if(movies.length===0) return res.status(404).send({message:"movies not found"})
            return res.status(200).send({
                message:"data",
                data:movies
        })
        }catch(err){
            console.log(err)
        }
    },
    update:async function(req,res){
        try{
            const id=req.params.id
            const foundedmovie=await MovieModel.findById(id)
            console.log(id)
            if(foundedmovie.length===0) return res.status(404).send({message:`${id} movie not found`})
            const updatedmovie=await MovieModel.findByIdAndUpdate(id,req.body,{new:true})
            return res.status(200).send({message:`${id} updated`,
            data:updatedmovie})
        }catch(err){
            console.log(err)
        }
    },
    delete:async function(req,res){
        try{
            const id=req.params.id
            const foundedmovie=await MovieModel.findById(id)
            if(foundedmovie.length===0) return res.status(404).send({message:`${id} movie not found`})
            const deletedmovie=await MovieModel.deleteOne({_id:id})
            return res.status(200).send({message:`${id} movie deleted`,
            data:deletedmovie})
        }catch(err){

        }
    }
}