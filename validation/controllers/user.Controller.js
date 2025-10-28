import pool from "../config/database.js";
import { getAllUsers } from "../constans.js";
import { checkuser } from "../middleware/validation.js";
import * as bcrypt from "bcrypt"


const createUser=async(req,res)=>{
    try{
        const {value,error}=checkuser(req.body)
        if(error) return res.status(422).send(error.details[0].message)
        const {name,email,password,date_of_birth}=value
        const hashedPassword=await bcrypt.hash(password,10)
        const {rows}=await pool.query(`INSERT INTO users(name,email,password,date_of_birth) VALUES($1,$2,$3,$4) RETURNING *`,[name,email,hashedPassword,date_of_birth])
        return res.status(201).send(rows[0])
    }catch(err){
        console.log(err)
    }
}



const login=async (req,res)=>{
    try{
        const {email,password}=req.body
        const foundedUser=await pool.query(
            `SELECT * FROM users  WHERE email=$1`,[email]           
        )
        if(!foundedUser) return res.status(404).send({message:"Not found this user"})
        const matchPassword=await bcrypt.compare(password,foundedUser.rows[0].password)
        if(!matchPassword) return res.status(404).send({message:"Invalid password"})
        return res.status(200).send({message:"Logged in successfully"})
    }catch(err){
        console.log(err)
    }
}


const getAll=async(req,res)=>{
    try{
        const query=`SELECT * FROM users`
        const {rows}=await pool.query(query)
        return res.status(400).send(rows[0])
    }catch(err){
        console.log(err)
    }
}


const getOne=async(req,res)=>{
    try{
        const id=req.params.id
        const all=await getAllUsers
        const userIndex=all.findIndex(user=>user.id===+id)
        if(userIndex===-1) return res.status(400).send({message:`${id} not found`})
        const query=`SELECT * FROM users WHERE id=$1`
        const{rows}=await pool.query(query)
        return res.status(200).send(rows[0])
    }catch(err){
        console.log(err)
    }
}

const update=async (req,res)=>{
    try{
        const id=req.params.id
        const {name,email,password,date_of_birth}=req.body
        
    }catch(err){
        console.log(err)
    }
}






export {createUser,login,getAll,getOne,update}
