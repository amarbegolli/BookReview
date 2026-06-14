const BookService = require('../services/book.service');

async function listBooks (req, res, next) {
    try{
        const books = await BookService.listBooksService();
        if(!books) {
            return res.status(404).json({message: `No books found!`});
        }
        return res.status(200).json({books});
    } catch(err) {
        next(err);
    }
};

async function getBookById(req, res, next) {
    try{
        const { id } = req.params;
        const book = await BookService.getBookByIdService(id);
        if(!book) {
            return res.status(404).json({message: `Book with id ${id} does not exist!`})
        }
        return res.status(200).json({book})
    } catch(err) {
        next(err)
    }
};

async function createBook (req, res, next) {
    try{
        const { title, author, publishedYear, availability } = req.body;
        if(!title || !author || !publishedYear || availability === undefined){
            return res.status(400).json({message: `All fields are required`});
        } 
        const createdBook = await BookService.createBookService(req.body); 
        return res.status(201).json({message: `Book is created succesfully`, createdBook});
    } catch (err) {
        next(err);
    }
};

async function updateBook(req, res, next) {
    try{
        const { id } = req.params;
        const updatedBook = await BookService.updateBookService(id, req.body);
        if(!updatedBook) {
            return res.status(404).json({message: `Book with id ${id} does not exist!`})
        }
        return res.status(200).json({updatedBook});
    } catch (err){
        next(err); 
    }
};

async function deleteBook(req, res, next) {
    try{
        const { id } = req.params;
        const deletedBook = await BookService.deleteBookService(id);
        if(!deletedBook) {
            return res.status(404).json({message: `Book with id ${id} does not exist!`})
        }
        return res.status(204).send();
    } catch (err) {
        next(err);
    }
};

module.exports = {
    listBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};