const Joi = require("joi");

const createProductSchema = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0).default(0),
  category: Joi.string().required()
});

const updateProductSchema = Joi.object({
  name: Joi.string(),
  price: Joi.number().positive(),
  stock: Joi.number().integer().min(0),
  category: Joi.string()
}).min(1);

const productIdSchema = Joi.object({
  id: Joi.string().length(24).required()
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  productIdSchema
};