import request from 'supertest';
import { createApp } from '../src/app';
import { todoModel } from '../src/models/todo.model';

describe('Todo API', () => {
  let app: any;

  beforeEach(() => {
    app = createApp();
    todoModel.deleteAll();
  });

  describe('GET /api/health', () => {
    it('should return health check status', async () => {
      const response = await request(app).get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Todo API is running');
    });
  });

  describe('POST /api/todos', () => {
    it('should create a new todo', async () => {
      const newTodo = {
        title: 'Test Todo',
        description: 'This is a test todo',
      };

      const response = await request(app).post('/api/todos').send(newTodo);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(newTodo.title);
      expect(response.body.data.description).toBe(newTodo.description);
      expect(response.body.data.completed).toBe(false);
      expect(response.body.data.id).toBeDefined();
    });

    it('should return 400 if title is missing', async () => {
      const response = await request(app).post('/api/todos').send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Title is required');
    });

    it('should return 400 if title is too long', async () => {
      const response = await request(app)
        .post('/api/todos')
        .send({ title: 'a'.repeat(201) });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/todos', () => {
    it('should return empty array when no todos exist', async () => {
      const response = await request(app).get('/api/todos');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual([]);
    });

    it('should return all todos', async () => {
      await request(app).post('/api/todos').send({ title: 'Todo 1' });
      await request(app).post('/api/todos').send({ title: 'Todo 2' });

      const response = await request(app).get('/api/todos');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
    });
  });

  describe('GET /api/todos/:id', () => {
    it('should return a todo by id', async () => {
      const createResponse = await request(app)
        .post('/api/todos')
        .send({ title: 'Test Todo' });

      const todoId = createResponse.body.data.id;
      const response = await request(app).get(`/api/todos/${todoId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(todoId);
    });

    it('should return 404 for non-existent todo', async () => {
      const response = await request(app).get('/api/todos/non-existent-id');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('not found');
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('should update a todo', async () => {
      const createResponse = await request(app)
        .post('/api/todos')
        .send({ title: 'Original Title' });

      const todoId = createResponse.body.data.id;
      const updateData = {
        title: 'Updated Title',
        completed: true,
      };

      const response = await request(app).put(`/api/todos/${todoId}`).send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.completed).toBe(true);
    });

    it('should return 404 for non-existent todo', async () => {
      const response = await request(app)
        .put('/api/todos/non-existent-id')
        .send({ title: 'Updated' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 if no fields provided', async () => {
      const createResponse = await request(app)
        .post('/api/todos')
        .send({ title: 'Test' });

      const todoId = createResponse.body.data.id;
      const response = await request(app).put(`/api/todos/${todoId}`).send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('should delete a todo', async () => {
      const createResponse = await request(app)
        .post('/api/todos')
        .send({ title: 'To be deleted' });

      const todoId = createResponse.body.data.id;
      const response = await request(app).delete(`/api/todos/${todoId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(todoId);

      const getResponse = await request(app).get(`/api/todos/${todoId}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for non-existent todo', async () => {
      const response = await request(app).delete('/api/todos/non-existent-id');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/todos/stats', () => {
    it('should return todo statistics', async () => {
      await request(app).post('/api/todos').send({ title: 'Todo 1' });
      await request(app).post('/api/todos').send({ title: 'Todo 2' });

      const createResponse = await request(app)
        .post('/api/todos')
        .send({ title: 'Todo 3' });

      await request(app)
        .put(`/api/todos/${createResponse.body.data.id}`)
        .send({ completed: true });

      const response = await request(app).get('/api/todos/stats');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.total).toBe(3);
      expect(response.body.data.completed).toBe(1);
      expect(response.body.data.pending).toBe(2);
    });
  });
});
