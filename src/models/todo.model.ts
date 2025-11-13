import { Todo, CreateTodoDTO, UpdateTodoDTO } from '../types/todo.types';
import { v4 as uuidv4 } from 'uuid';

class TodoModel {
  private todos: Todo[] = [];

  getAll(): Todo[] {
    return this.todos;
  }

  getById(id: string): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  create(data: CreateTodoDTO): Todo {
    const newTodo: Todo = {
      id: uuidv4(),
      title: data.title,
      description: data.description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: string, data: UpdateTodoDTO): Todo | null {
    const todo = this.getById(id);
    if (!todo) {
      return null;
    }

    if (data.title !== undefined) {
      todo.title = data.title;
    }
    if (data.description !== undefined) {
      todo.description = data.description;
    }
    if (data.completed !== undefined) {
      todo.completed = data.completed;
    }
    todo.updatedAt = new Date();

    return todo;
  }

  delete(id: string): Todo | null {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) {
      return null;
    }
    const deletedTodo = this.todos.splice(index, 1)[0];
    return deletedTodo;
  }

  deleteAll(): void {
    this.todos = [];
  }

  count(): number {
    return this.todos.length;
  }

  getCompleted(): Todo[] {
    return this.todos.filter(todo => todo.completed);
  }

  getPending(): Todo[] {
    return this.todos.filter(todo => !todo.completed);
  }
}

export const todoModel = new TodoModel();
