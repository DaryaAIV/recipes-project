const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        error: true,
        message: message,
        statusCode: statusCode
    });
};

module.exports = errorHandler;