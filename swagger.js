const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API',
      version: '1.0.0',
      description: 'API de gestion d’articles de blog (CRUD + recherche)',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur local',
      },
    ],
  },
  apis: ['./routes/*.js', './models/*.js'], // fichiers contenant les annotations
};

const specs = swaggerJsdoc(options);
module.exports = specs;
