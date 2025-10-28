import { json } from "express"

const users=[
    {id:1,name:"alice"},
    {id:2,name:"bob"},
    {id:3,name:"Charlie"}
]


export function getAllUsers(req,res,next){
    res.json(users)
}


export const getOneUser=(req,res)=>{
    const userId=parseInt(req.params.id,10)
    const user =users.find(u=>u.id===userId)
    if(user){
        res.json(user)
    }else{
        res.status(404).send({message:"User not found"})
    }
}


export const createUser=(req,res)=>{
    const newUser={
        id:users.length+1,
        name:res.body.name
    }
    users.push(newUser)
    res.status(201,json(newUser))
}


export const updateUser=(req,res)=>{
    const userId=parseInt(req.params.id,10)
    const data=req.body
    const user=users.find(u=>u.id===userId)
    if(!user){
        res.status(404).json({message:"User not found"})
    }
    const updateuser={...data,...user,id}
    users[userId]=updateuser
    
    
}



export const deleteUser=(req,res)=>{
    const userId=parseInt(req.params.id,10)
    if(!userId){
        res.status(404).json({message:"User id not found"})
    }
    users=users.filter((user)=>user.id===userId)
    res.status(201).json({message:"Deleted successfully"})
}