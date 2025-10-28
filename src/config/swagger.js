const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '',
      version: '1.0.0',
      description: 'Node.js backend made by Mayson',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 7070}${process.env.API_PREFIX || '/ap-southeast-2-backstractelb-79221e-coll-a221abc3f2754c9a823e3c80e244dcff/api'}`,
        description: 'Backend application server',
      },
    ],
    components: {
      schemas: {PostHealthCheckRequest: {
          type: 'object',
          properties: { 
            
            updated_at: { type: 'string' }},
          required: []
        }, 

        PutHealthCheckRequest: {
          type: 'object',
          properties: { 
            
            id: { type: 'integer' }, 
            updated_at: { type: 'string' }},
          required: []
        }, 
      }
    }

  },
  apis: ['./src/routes/*.js'], // Path to the API files
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerSpec };