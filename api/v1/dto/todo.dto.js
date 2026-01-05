export default class Todo {
    constructor(title, completed = false) {
        this.title = title;
        this.completed = completed;
    }

    updateTask = ({ title, completed }) => {
        if (title) {
            this.title = title;
        }
        if (this.completed !== completed) {
            this.completed = completed;
        }
    }
}