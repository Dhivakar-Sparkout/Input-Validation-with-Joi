const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(6)
    .pattern(/^(?=.*[A-Z])(?=.*[0-9]).*$/)
    .message("Password must include an uppercase letter and a number")
    .required(),
  role: Joi.string().valid("user", "admin").default("user")
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  role: Joi.string().valid("user", "admin")
}).min(1);

const userIdSchema = Joi.object({
  id: Joi.string().length(24).required()
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  userIdSchema
};
