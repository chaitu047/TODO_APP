import ToDoService from '../service/todo.service.js';
import ToDo from '../dto/todo.dto.js';
import sendRequest from '../../../utils/sendRequest.js';

export default class ToDoController {
    constructor() {
        this.service = new ToDoService();
    }

    addTask = async (req, res) => {
        const { title } = req.body;
        const task = await this.service.addTask(title);
        sendRequest(res, "task added", true, 200, task);
    }

    getTask = async (req, res) => {
        const { id } = req.params;
        const task = await this.service.getTask(id);
        sendRequest(res, "task fetched", true, 200, task);
    }

    getAll = async (req, res) => {
        const tasks = await this.service.getAll();
        sendRequest(res, "tasks fetched", true, 200, tasks);
    }

    deleteTask = async (req, res) => {
        const { id } = req.params;
        const task = await this.service.deleteTask(id);
        sendRequest(res, "task deleted", true, 200, task);
    }

    updateTask = async (req, res) => {
        const { id } = req.params;
        const { title, completed } = req.body;
        const dto = new ToDo(title, completed);
        const updatedTask = await this.service.updateTask(id, dto);
        sendRequest(res, "task updated", true, 200, updatedTask);
    }
}