import Joi from "joi";

export function teamValidation(data) {
    const teamSchema = Joi.object({
        name: Joi.string().min(2).required(),
        founded_year: Joi.number().required().positive(),
        coach: Joi.string().required(),
        rank: Joi.number().required().positive(),
    })
    return teamSchema.validate(data);
}
