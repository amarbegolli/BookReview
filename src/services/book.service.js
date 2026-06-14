const bookModel = require('../models/book.model');


async function listBooksService() {
    const books = await bookModel.find();
    return books;
};

async function getBookByIdService(id) {
    const book = await bookModel.findById(id);
    return book;
};

async function createBookService(body) {
    const newBook = new bookModel(body);
    await newBook.save();
    return newBook;
}

async function updateBookService(id, body) {
    const updatedBook = await bookModel.findByIdAndUpdate(id, body, {new: true});
    return updatedBook;
};

async function deleteBookService(id) {
    const deletedBook = await bookModel.findByIdAndDelete(id);
    return deletedBook;
};

module.exports = {
    listBooksService,
    getBookByIdService,
    createBookService,
    updateBookService,
    deleteBookService
};