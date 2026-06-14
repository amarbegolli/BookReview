const generateToken = require('../utils/jwt.utils');
const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');


async function register(body) {
    const {name, email, password, role} = body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
        throw new Error(`User already exists`);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new userModel({ name, email, password: hashedPassword, role})
    await newUser.save();
    return newUser;
};

async function login (body) {
    const {email, password} = body;
    const loggedUser = await userModel.findOne({email});
    if(!loggedUser) {
        throw new Error(`User not found`)
    }
    const checkPassword = await bcrypt.compare(password, loggedUser.password);
    if(!checkPassword) {
        throw new Error(`Password is not correct`);
    };
    const createToken = generateToken(loggedUser);

    return {user: loggedUser, token: createToken};
};


module.exports = {
    register,
    login
};