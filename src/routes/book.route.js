const express = require('express');
const BookController = require('../controllers/book.controller');
const valid = require('../middlewares/auth.middleware');
const isAdmin = require('../middlewares/role.middleware');
const router = express.Router();


router.get('/', valid, BookController.listBooks);
router.get('/:id', valid, BookController.getBookById);
router.post('/',  valid, isAdmin, BookController.createBook);
router.put('/:id', valid, isAdmin, BookController.updateBook);
router.delete('/:id', valid, isAdmin, BookController.deleteBook);

module.exports = router;
