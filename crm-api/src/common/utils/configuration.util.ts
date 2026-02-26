import * as Joi from 'joi';

export const environmentValidationSchema = Joi.object({
  PORT: Joi.number().port().optional().default(3000),
  DATABASE_URL: Joi.string().uri(),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
});
