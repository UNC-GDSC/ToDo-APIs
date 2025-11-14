import swaggerJsdoc from 'swagger-jsdoc';
import { envConfig } from './env.config';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Todo API',
      version: '1.0.0',
      description: 'A professional Todo API built with TypeScript and Express',
      contact: {
        name: 'GDSC-UNC',
        url: 'https://github.com/UNC-GDSC/ToDo-APIs',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: `http://localhost:${envConfig.PORT}${envConfig.API_PREFIX}`,
        description: 'Development server',
      },
      {
        url: `https://api.example.com${envConfig.API_PREFIX}`,
        description: 'Production server',
      },
    ],
    tags: [
      {
        name: 'Health',
        description: 'Health check endpoints',
      },
      {
        name: 'Todos',
        description: 'Todo management endpoints',
      },
    ],
    components: {
      schemas: {
        Todo: {
          type: 'object',
          required: ['id', 'title', 'completed', 'createdAt', 'updatedAt'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Unique identifier',
              example: '550e8400-e29b-41d4-a716-446655440000',
            },
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Buy groceries',
            },
            description: {
              type: 'string',
              maxLength: 1000,
              description: 'Todo description',
              example: 'Milk, eggs, bread',
            },
            completed: {
              type: 'boolean',
              description: 'Completion status',
              example: false,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
              example: '2025-11-13T12:00:00.000Z',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
              example: '2025-11-13T12:00:00.000Z',
            },
          },
        },
        CreateTodoDTO: {
          type: 'object',
          required: ['title'],
          properties: {
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Buy groceries',
            },
            description: {
              type: 'string',
              maxLength: 1000,
              description: 'Todo description',
              example: 'Milk, eggs, bread',
            },
          },
        },
        UpdateTodoDTO: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Buy groceries and cook dinner',
            },
            description: {
              type: 'string',
              maxLength: 1000,
              description: 'Todo description',
              example: 'Updated description',
            },
            completed: {
              type: 'boolean',
              description: 'Completion status',
              example: true,
            },
          },
        },
        ApiResponse: {
          type: 'object',
          required: ['success'],
          properties: {
            success: {
              type: 'boolean',
              description: 'Request success status',
            },
            data: {
              description: 'Response data',
            },
            message: {
              type: 'string',
              description: 'Response message',
            },
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
        Stats: {
          type: 'object',
          properties: {
            total: {
              type: 'integer',
              description: 'Total number of todos',
              example: 10,
            },
            completed: {
              type: 'integer',
              description: 'Number of completed todos',
              example: 6,
            },
            pending: {
              type: 'integer',
              description: 'Number of pending todos',
              example: 4,
            },
          },
        },
      },
      responses: {
        BadRequest: {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ApiResponse',
              },
              example: {
                success: false,
                error: 'Title is required and must be a non-empty string',
              },
            },
          },
        },
        NotFound: {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ApiResponse',
              },
              example: {
                success: false,
                error: 'Todo not found',
              },
            },
          },
        },
        InternalServerError: {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ApiResponse',
              },
              example: {
                success: false,
                error: 'Internal server error',
              },
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
