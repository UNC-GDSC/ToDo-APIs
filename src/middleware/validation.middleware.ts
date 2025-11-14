import { Request, Response, NextFunction } from 'express';
import { CreateTodoDTO, UpdateTodoDTO } from '../types/todo.types';

export const validateTodoCreate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { title }: CreateTodoDTO = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: 'Title is required and must be a non-empty string',
    });
    return;
  }

  if (title.length > 200) {
    res.status(400).json({
      success: false,
      error: 'Title must be less than 200 characters',
    });
    return;
  }

  // Trim title
  req.body.title = title.trim();

  // Validate description if provided
  if (req.body.description) {
    if (typeof req.body.description !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Description must be a string',
      });
      return;
    }
    if (req.body.description.length > 1000) {
      res.status(400).json({
        success: false,
        error: 'Description must be less than 1000 characters',
      });
      return;
    }
    req.body.description = req.body.description.trim();
  }

  next();
};

export const validateTodoUpdate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { title, description, completed }: UpdateTodoDTO = req.body;

  // At least one field must be provided
  if (title === undefined && description === undefined && completed === undefined) {
    res.status(400).json({
      success: false,
      error: 'At least one field (title, description, or completed) must be provided',
    });
    return;
  }

  // Validate title if provided
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: 'Title must be a non-empty string',
      });
      return;
    }
    if (title.length > 200) {
      res.status(400).json({
        success: false,
        error: 'Title must be less than 200 characters',
      });
      return;
    }
    req.body.title = title.trim();
  }

  // Validate description if provided
  if (description !== undefined) {
    if (typeof description !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Description must be a string',
      });
      return;
    }
    if (description.length > 1000) {
      res.status(400).json({
        success: false,
        error: 'Description must be less than 1000 characters',
      });
      return;
    }
    req.body.description = description.trim();
  }

  // Validate completed if provided
  if (completed !== undefined && typeof completed !== 'boolean') {
    res.status(400).json({
      success: false,
      error: 'Completed must be a boolean',
    });
    return;
  }

  next();
};
