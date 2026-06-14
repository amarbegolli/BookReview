const express = require('express');
const errorMiddleware = require('./src/middlewares/error.middleware');
const authRoute = require('./src/routes/auth.route');
const bookRoute = require('./src/routes/book.route');
const reviewRoute = require('./src/routes/review.route');
const connectDB = require('./src/config/db');

require('dotenv').config();

const app = express();

const API_PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.use('/auth', authRoute);

app.use('/books', bookRoute);
app.use('/reviews', reviewRoute);
app.use(errorMiddleware);

app.listen(API_PORT, () => {
    console.log(`Server is listening on port ${API_PORT}`);
});