function error (err, req, res, next) {
    const statusCode = err.statusCode || 500;
    const message = err.message || `Internal Service Error`; 

    return res.status(statusCode).json({message});
};

module.exports = error;