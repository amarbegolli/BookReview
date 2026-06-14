const AuthService = require('../services/auth.service');


async function register(req, res, next) {
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({message: `All fields are required!`})
        }
        const registered = await AuthService.register(req.body);
        return res.status(201).json({message: `The user is registered succesfully`, registered})
    } catch (err) {
        next (err);
    }
};

async function login(req, res, next) {
    try{
        const logged = await AuthService.login(req.body);
        return res.status(200).json({logged})
    } catch (err) {
        next(err)
    } 
};

module.exports = {
    register,
    login
};
