import { Schema,connect,model } from "mongoose";


await connect('mongodb+srv://ibrohim:1234@miniproject.2bqffq9.mongodb.net/')



const userSchema=new Schema({
    first_name:{
        type:String,
        required:true,
        trim:true
    },
    last_name:{
        type:String,
        required:true,
        trim:true
    },
    age:{
        type:Number,
        min:0,
        max:120
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    isActive:{
        type:Boolean,
        default:false
    }
})


export const User=model("sales",userSchema)


const user=new User({name:"ali",age:13})

await user.save