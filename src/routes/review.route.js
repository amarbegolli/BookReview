const express = require('express');
const ReviewController = require('../controllers/review.controller');
const valid = require('../middlewares/auth.middleware');
const router = express.Router();


router.get('/', valid, ReviewController.listReviews);
router.get('/:id', valid, ReviewController.getReviewsById);
router.post('/', valid, ReviewController.createReview);
router.put('/:id', valid, ReviewController.updateReview);
router.delete('/:id', valid, ReviewController.deleteReview);

module.exports = router;