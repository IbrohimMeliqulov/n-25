import Joi from "joi";


export function checkuser(data){
    const userSchema=Joi.object({
        name:Joi.string().min(2).max(25).required(),
        email:Joi.string().email().required(),
        password:Joi.string().min(8).max(50).required(),
        date_of_birth:Joi.date().required()
    })
    return userSchema.validate(data,{abortEarly:true})
}


export function userValidationUpdate(data){
    const userSchema=Joi.object({
        name:Joi.string().min(2).max(25),
        email:Joi.string().email(),
        password:Joi.string().min(8).max(20),
        date_of_birth:Joi.date()
    })
    return userSchema.validate(data,{abortEarly:true})
}