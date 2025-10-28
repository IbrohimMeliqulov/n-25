import pool from "./config/database.js"

export async function getAllUsers(){
    try{
        const query=`SELECT * FROM users`
        const result=await pool.query(query)
        return result
    }catch(err){
        console.log(err)
    }
}