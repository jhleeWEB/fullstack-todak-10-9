// Data Validation Schema
import joi from 'joi';

export const schemas = {
  // User validation
  userCreateSchema: joi.object().keys({
    email: joi.string().email().required(),
    password: joi.string().min(8).required(),
    name: joi.string().min(2).max(100).required()
  }),

  userUpdateSchema: joi.object().keys({
    email: joi.string().email(),
    name: joi.string().min(2).max(100),
    phone: joi.string().regex(/^\d{10,15}$/)
  }),

  // Post validation
  postCreateSchema: joi.object().keys({
    title: joi.string().min(5).max(200).required(),
    content: joi.string().min(10).required(),
    tags: joi.array().items(joi.string().max(50))
  }),

  // Login validation
  loginSchema: joi.object().keys({
    email: joi.string().email().required(),
    password: joi.string().required()
  })
};

// Validation middleware factory
export const validateRequest = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property]);

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }

    req[property] = value;
    next();
  };
};
