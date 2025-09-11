import createHttpError from 'http-errors';
import swaggerUI from 'swagger-ui-express';
import fs from 'node:fs';
import { SWAGGER_PATH } from '../constants/index.js';

export const swaggerDocs = () => {
  return [
    swaggerUI.serve,
    async (req, res, next) => {
      try {
        const swaggerDoc = JSON.parse(fs.readFileSync(SWAGGER_PATH, 'utf8'));
        await swaggerUI.setup(swaggerDoc)(req, res, next);
      } catch (err) {
        console.error('Swagger load error:', err);
        next(createHttpError(500, "Can't load swagger docs"));
      }
    },
  ];
};
