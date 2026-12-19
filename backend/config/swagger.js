const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',

        info: {
            title: 'Personal Task Manager API',
            version: '1.0.0',
            description: 'API documentation for managing personal tasks',
        },

        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Development server',
            },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },

    apis: ['./docs/task/*.js', './docs/user/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
