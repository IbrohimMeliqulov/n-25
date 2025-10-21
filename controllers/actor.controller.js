import ActorModel from "../models/Actor.models.js";


export const actorController={
    create:async function(req,res){
        try{
            const actor=await ActorModel.create(req.body)
            return res.status(201).send({
                message:"Successfully created",
                data:actor
            })
        }catch(err){
            console.log(err)
        }
    },
    getAllActors:async function(req,res){
        try{
            const actors=await ActorModel.find().populate("movieId")
            if(actors.length===0) return res.status(404).send({message:"Actors not found"})
            return res.status(200).send({message:"data found",data:actors})
        }catch(err){
            console.log(err)
        }
    },
    update:async function(req,res){
        try{
            const id=req.params.id
            const foundedactor=await ActorModel.findById(id)
            if(foundedactor.length===0) return res.status(404).send({
                message:`${id} actor not found`
            })
            const updatedActor=await ActorModel.findByIdAndUpdate(id,req.body,{new:true})
            return res.status(200).send({
                message:`${id} updated`,
                data:updatedActor
            })
        }catch(err){
            console.log(err)
        }
    },delete:async function(req,res){
        try{
            const id=req.params.id
            const foundedactor=await ActorModel.findById(id)
            if(foundedactor.length===0) return res.status(404).send({message:`${id} actor not found`})
            const deletedactor=await ActorModel.deleteOne({_id:id})
            return res.status(200).send({message:`${id} actor deleted from table`,data:deletedactor})
        }catch(err){
            console.log(err)
        }
    }
}