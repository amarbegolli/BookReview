const ReviewService = require('../services/review.service');

async function listReviews(req, res, next) {
    try{
        const reviews = await ReviewService.listReviewsService();
        if(!reviews) {
            return res.status(404).json({message: `No reviews to show`});
        }
        return res.status(200).json({reviews});
    } catch (err) {
        next(err);
    }
};

async function getReviewsById(req, res, next) {
    try{
        const {id} = req.params;
        const review = await ReviewService.getReviewByIdService(id);
        if(!review) {
            return res.status(404).json({message: `Review with id ${id} does not exist!`})
        }
        return res.status(200).json({review}); 
    } catch (err) {
        next(err);
    }
};

async function createReview (req, res, next) {
    try{
        const { book, rating, comment } = req.body;
        if(!book || !rating || !comment) {
            return res.status(400).json({message: `All fields are required`});
        }
        const createdReview = await ReviewService.createReviewService(req.body, req.user.id);
        return res.status(201).json({message: `Review created succesfully.`, createdReview});
    } catch(err) {
        next(err);
    }
};

async function updateReview(req, res, next) {
    try{
        const { id } = req.params;
        const review = await ReviewService.getReviewByIdService(id);
        if(!review) {
            return res.status(404).json({message: `Review with id ${id} does not exist!`})
        }
        if(review.user.toString() !== req.user.id) {
            return res.status(403).json({message: `Not authorized!`});
        }
        const updatedReview = await ReviewService.updateReviewService(id ,req.body);
        return res.status(200).json({updatedReview});
    } catch (err) {
        next(err);
    }
};

async function deleteReview(req, res, next) {
    try{
        const { id } = req.params;
        const deletedReview = await ReviewService.getReviewByIdService(id);
        if(!deletedReview) {
            return res.status(404).json({message: `Review with id ${id} does not exist!`});
        }
        if(deletedReview.user.toString() !== req.user.id) {
            return res.status(403).json({ message: `Not authorized!` });
        }           
        await ReviewService.deleteReviewService(id)
        return res.status(204).send();
    } catch(err) {
        next(err);
    }
};


module.exports = {
    listReviews,
    getReviewsById,
    createReview,
    updateReview,
    deleteReview
};