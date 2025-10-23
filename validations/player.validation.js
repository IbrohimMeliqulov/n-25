import Joi from "joi";

export function playerValidation(data) {
    const teamSchema = Joi.object({
        name: Joi.string().min(2).required(),
        surename: Joi.string().min(2).required(),
        age: Joi.number().required().positive(),
        salary: Joi.number().required().positive(),
        transfer_fee: Joi.number().required().positive(),
        position: Joi.string().required()
    })
    return teamSchema.validate(data);
}
