export default class AppError extends Error{
    constructor(message, status_code=400){
        super(message);
        this.statusCode = status_code;
        this.isOperational = true;
    }
}