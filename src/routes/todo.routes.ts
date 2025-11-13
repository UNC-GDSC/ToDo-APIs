import { Router } from 'express';
import { todoController } from '../controllers/todo.controller';
import { validateTodoCreate, validateTodoUpdate } from '../middleware/validation.middleware';

const router = Router();

// GET /api/todos - Get all todos
router.get('/', todoController.getAllTodos.bind(todoController));

// GET /api/todos/stats - Get todo statistics
router.get('/stats', todoController.getStats.bind(todoController));

// GET /api/todos/:id - Get a single todo by id
router.get('/:id', todoController.getTodoById.bind(todoController));

// POST /api/todos - Create a new todo
router.post('/', validateTodoCreate, todoController.createTodo.bind(todoController));

// PUT /api/todos/:id - Update an existing todo
router.put('/:id', validateTodoUpdate, todoController.updateTodo.bind(todoController));

// DELETE /api/todos/:id - Delete a todo by id
router.delete('/:id', todoController.deleteTodo.bind(todoController));

export default router;
