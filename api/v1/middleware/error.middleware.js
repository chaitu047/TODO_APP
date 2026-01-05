import AppError from '../../../utils/error.js';
const errorMiddleware = async (error, req, res, next) => {

    console.log(error);

    if (error.isJsError) {
        return res.status(400).json({
            essage: error.details[0].message,
            status_code: 400,
            status: false
        })
    }

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            essage: error.message,
            status_code: error.statusCode,
            status: false
        })
    }

    return res.status(500).json({
        message: 'internal server error',
        status_code: 500,
        status: false
    })
}

export default errorMiddleware;