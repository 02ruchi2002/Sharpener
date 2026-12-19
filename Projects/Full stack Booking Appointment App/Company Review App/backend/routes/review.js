const express = require('express');
const reviewController = require('../controller/review')

const router = express.Router();

router.get('/:companyName',reviewController.getAllReview)
router.post('/add',reviewController.addReview)

module.exports = router;