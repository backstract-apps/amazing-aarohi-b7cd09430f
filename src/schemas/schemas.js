const Joi = require('joi');

const GetHealthCheckIdSchema = Joi.object({
  id: Joi.number().integer().required()
});

const PostHealthCheckSchema = Joi.object({
  id: Joi.number().integer().optional().allow(null), 
  updated_at: Joi.string().optional().allow(null)
  
});

const PutHealthCheckIdSchema = Joi.object({
  id: Joi.number().integer().required(),
  updated_at: Joi.string().optional().allow(null)
  
});

const DeleteHealthCheckIdSchema = Joi.object({
  id: Joi.number().integer().required()
});



module.exports = {

  GetHealthCheckIdSchema,
  PostHealthCheckSchema,
  PutHealthCheckIdSchema,
  DeleteHealthCheckIdSchema
};