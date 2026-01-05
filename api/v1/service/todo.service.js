import ToDoRepo from '../repository/todo.repo.js';

export default class ToDoService {

    constructor() {
        this.repo = new ToDoRepo;
    }

    addTask = async (title) => {
        const task = await this.repo.addTask(title);
        return task;
    }

    getTask = async (id) => {
        const task = await this.repo.getTask(id);
        return task;
    }

    getAll = async () => {
        const tasks = await this.repo.getAll();
        return tasks;
    }

    deleteTask = async (id) => {
        const task = await this.repo.deleteTask(id);
        return task;
    }

    updateTask = async (id, dto) => {
        const task = await this.repo.updateTask(id, dto);
        return task;
    }

}