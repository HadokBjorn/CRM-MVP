import * as Joi from 'joi';

export const environmentValidationSchema = Joi.object({
  PORT: Joi.number().port().optional().default(3000),
  BASE_URL: Joi.string().uri().optional(),
  FULL_URL: Joi.string().uri().optional(),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql', 'postgres'] })
    .required(),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
});
