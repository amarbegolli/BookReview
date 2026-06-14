function role(req, res, next) {
    const isAdmin = req.user.role === 'admin';
    if(!isAdmin) {
        return res.status(403).json({message: `You don't have access to further functions!`});
    }
    next();
};

module.exports = role;