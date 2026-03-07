
const printErrorHandler = (error, req, res, next) => {
    console.log(error.stack);
    next(error);
}

const generalErrorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal server error';

    res.status(statusCode).json({
        status: statusCode,
        message
    });
}

module.exports = { printErrorHandler, generalErrorHandler }

