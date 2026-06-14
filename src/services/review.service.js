const reviewModel = require('../models/review.model');

async function listReviewsService() {
    const reviews = await reviewModel.find();
    return reviews;
};

async function getReviewByIdService(id) {
    const review = await reviewModel.findById(id);
    return review;
};

async function createReviewService(body, userId) {
    const newReview = await reviewModel.create({...body, user: userId});
    return newReview;
};

async function updateReviewService(id, body) {
    const updatedReview = await reviewModel.findByIdAndUpdate(id, body, {new: true});
    return updatedReview;
};

async function deleteReviewService(id) {
    const deletedReview = await reviewModel.findByIdAndDelete(id);
    return deletedReview;
};

module.exports = {
    listReviewsService,
    getReviewByIdService,
    createReviewService,
    updateReviewService,
    deleteReviewService
};