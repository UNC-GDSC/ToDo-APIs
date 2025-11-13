# Todo API

A professional, production-ready RESTful Todo API built with TypeScript and Express. This application demonstrates best practices in Node.js development including proper project structure, error handling, validation, testing, and code quality tools.

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete todos
- **Type Safety**: Written in TypeScript with strict type checking
- **Proper Architecture**: Organized with MVC pattern (Models, Controllers, Routes)
- **Input Validation**: Request validation with detailed error messages
- **Error Handling**: Centralized error handling middleware
- **Logging**: Structured JSON logging for better observability
- **Security**: Helmet.js for security headers, CORS support
- **Testing**: Comprehensive test suite with Jest and Supertest
- **Code Quality**: ESLint and Prettier for consistent code style
- **Environment Configuration**: Dotenv for environment variables
- **Statistics Endpoint**: Track completed vs pending todos

## Project Structure

```
todo-api/
├── src/
│   ├── config/           # Configuration files
│   │   └── env.config.ts
│   ├── controllers/      # Request handlers
│   │   └── todo.controller.ts
│   ├── middleware/       # Express middleware
│   │   ├── error.middleware.ts
│   │   ├── logger.middleware.ts
│   │   └── validation.middleware.ts
│   ├── models/          # Data models
│   │   └── todo.model.ts
│   ├── routes/          # API routes
│   │   ├── index.ts
│   │   └── todo.routes.ts
│   ├── types/           # TypeScript type definitions
│   │   ├── express.types.ts
│   │   └── todo.types.ts
│   ├── utils/           # Utility functions
│   │   └── logger.ts
│   ├── app.ts           # Express app configuration
│   └── server.ts        # Server entry point
├── tests/               # Test files
│   └── todo.test.ts
├── .env.example         # Environment variables template
├── .eslintrc.json       # ESLint configuration
├── .prettierrc          # Prettier configuration
├── jest.config.js       # Jest configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies and scripts
```

## Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/UNC-GDSC/ToDo-APIs.git
   cd ToDo-APIs
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   API_PREFIX=/api
   ```

## Usage

### Development Mode

Run the application with auto-reload on file changes:

```bash
npm run dev
```

### Production Mode

Build and run the compiled application:

```bash
npm run build
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

## API Documentation

Base URL: `http://localhost:3000/api`

### Health Check

**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "success": true,
  "message": "Todo API is running",
  "timestamp": "2025-11-13T12:00:00.000Z"
}
```

### Todo Endpoints

#### Get All Todos

**GET** `/todos`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "createdAt": "2025-11-13T12:00:00.000Z",
      "updatedAt": "2025-11-13T12:00:00.000Z"
    }
  ],
  "message": "Retrieved 1 todos"
}
```

#### Get Todo by ID

**GET** `/todos/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "createdAt": "2025-11-13T12:00:00.000Z",
    "updatedAt": "2025-11-13T12:00:00.000Z"
  }
}
```

#### Create Todo

**POST** `/todos`

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Validation Rules:**
- `title` (required): String, 1-200 characters
- `description` (optional): String, max 1000 characters

**Response:** (201 Created)
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "createdAt": "2025-11-13T12:00:00.000Z",
    "updatedAt": "2025-11-13T12:00:00.000Z"
  },
  "message": "Todo created successfully"
}
```

#### Update Todo

**PUT** `/todos/:id`

**Request Body:**
```json
{
  "title": "Buy groceries and cook dinner",
  "description": "Updated description",
  "completed": true
}
```

**Validation Rules:**
- At least one field must be provided
- `title` (optional): String, 1-200 characters
- `description` (optional): String, max 1000 characters
- `completed` (optional): Boolean

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries and cook dinner",
    "description": "Updated description",
    "completed": true,
    "createdAt": "2025-11-13T12:00:00.000Z",
    "updatedAt": "2025-11-13T12:05:00.000Z"
  },
  "message": "Todo updated successfully"
}
```

#### Delete Todo

**DELETE** `/todos/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": true,
    "createdAt": "2025-11-13T12:00:00.000Z",
    "updatedAt": "2025-11-13T12:05:00.000Z"
  },
  "message": "Todo deleted successfully"
}
```

#### Get Statistics

**GET** `/todos/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 10,
    "completed": 6,
    "pending": 4
  }
}
```

### Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

Common HTTP status codes:
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Development

### Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:clean` - Clean build directory and rebuild
- `npm start` - Run compiled application
- `npm test` - Run test suite with coverage
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Check code for linting errors
- `npm run lint:fix` - Fix linting errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

### Running Tests

```bash
# Run all tests with coverage
npm test

# Run tests in watch mode
npm run test:watch
```

Test coverage report will be generated in the `coverage/` directory.

### Code Quality

This project uses ESLint and Prettier for code quality and formatting:

```bash
# Check for linting issues
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## Architecture

### Models
- **todo.model.ts**: In-memory data store and business logic for todos

### Controllers
- **todo.controller.ts**: Request handlers for todo operations

### Routes
- **todo.routes.ts**: Todo endpoint definitions
- **index.ts**: Main router combining all routes

### Middleware
- **error.middleware.ts**: Centralized error handling
- **logger.middleware.ts**: Request/response logging
- **validation.middleware.ts**: Input validation

### Types
- **todo.types.ts**: Todo-related TypeScript interfaces
- **express.types.ts**: Express-related TypeScript types

### Configuration
- **env.config.ts**: Environment variable management and validation

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 3000 |
| `API_PREFIX` | API route prefix | /api |

## Future Enhancements

- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] User authentication and authorization
- [ ] Pagination for todo lists
- [ ] Filtering and sorting
- [ ] Rate limiting
- [ ] API documentation with Swagger/OpenAPI
- [ ] Docker containerization
- [ ] CI/CD pipeline

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

GDSC-UNC

---

Built with TypeScript, Express, and best practices in mind.
