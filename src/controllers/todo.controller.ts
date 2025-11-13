import { Request, Response } from 'express';
import { todoModel } from '../models/todo.model';
import { CreateTodoDTO, UpdateTodoDTO } from '../types/todo.types';
import { ApiResponse } from '../types/express.types';

export class TodoController {
  async getAllTodos(req: Request, res: Response): Promise<void> {
    try {
      const todos = todoModel.getAll();
      const response: ApiResponse = {
        success: true,
        data: todos,
        message: `Retrieved ${todos.length} todos`,
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve todos',
      });
    }
  }

  async getTodoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const todo = todoModel.getById(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: todo,
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve todo',
      });
    }
  }

  async createTodo(req: Request, res: Response): Promise<void> {
    try {
      const todoData: CreateTodoDTO = req.body;
      const newTodo = todoModel.create(todoData);

      const response: ApiResponse = {
        success: true,
        data: newTodo,
        message: 'Todo created successfully',
      };
      res.status(201).json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to create todo',
      });
    }
  }

  async updateTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData: UpdateTodoDTO = req.body;

      const updatedTodo = todoModel.update(id, updateData);

      if (!updatedTodo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: updatedTodo,
        message: 'Todo updated successfully',
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update todo',
      });
    }
  }

  async deleteTodo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deletedTodo = todoModel.delete(id);

      if (!deletedTodo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: deletedTodo,
        message: 'Todo deleted successfully',
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to delete todo',
      });
    }
  }

  async getStats(req: Request, res: Response): Promise<void> {
    try {
      const all = todoModel.getAll();
      const completed = todoModel.getCompleted();
      const pending = todoModel.getPending();

      const response: ApiResponse = {
        success: true,
        data: {
          total: all.length,
          completed: completed.length,
          pending: pending.length,
        },
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve stats',
      });
    }
  }
}

export const todoController = new TodoController();
