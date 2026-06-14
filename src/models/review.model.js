const mongoose = require('mongoose');


const reviewSchema = new mongoose.Schema({
    book: 
        {type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true},
    user: 
        {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    rating: 
        {type: Number, required: true},
    comment: 
        {type: String, required: true}
}, {timestamps: true});

const review = mongoose.model('Review', reviewSchema); 

module.exports = review;