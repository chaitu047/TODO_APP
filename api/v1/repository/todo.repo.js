import ToDo from '../models/todo.model.js';

export default class ToDoRepo {
    constructor() {
        this.model = ToDo;
    }

    addTask = async (title)=>{
        const task = await this.model.create({title});
        return task;
    }

    getTask = async (id) => {
        const task  = await this.model.findById(id);
        return task;
    }

    getAll = async() => {
        const tasks  = await this.model.find();
        return tasks;
    }

    deleteTask = async (id) => {
        const task = await this.model.findByIdAndDelete(id);
        return task;
    }  
    
    updateTask = async (id, {title,completed}) => {
        const task = await this.model.findById(id);
        task.title = title;
        task.completed = completed;
        const updatedTask = await task.save();
        return updatedTask;
    }  

}