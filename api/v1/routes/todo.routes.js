import express from 'express';
import ToDoController from '../controller/todo.controller.js';
import {createToDoSchema, updateToDoSchema} from '../validation/todo.validation.js';
import { validate } from '../middleware/validate.middleware.js'

const todoRouter = express.Router();
const todoController = new ToDoController();

todoRouter.post('/add-task', validate(createToDoSchema), todoController.addTask);
todoRouter.get('/get-all', todoController.getAll);
todoRouter.get('/get-task/:id', todoController.getTask);
todoRouter.post('/delete-task/:id', todoController.deleteTask);
todoRouter.post('/update-task/:id', validate(updateToDoSchema),todoController.updateTask);

export default todoRouter;