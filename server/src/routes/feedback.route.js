const express = require('express');
const { getAllFeedback,
    getAllFeedbackByCarId,
    getThreeLatestFeedback,
    createFeedback,
    getAllFeedbackByUserId,
    editFeedback } = require('../controllers/feedback.controller');
const bodyParser = require('body-parser');

const feedbackRouter = express.Router();
feedbackRouter.use(bodyParser.json());

feedbackRouter.get('/threeLatest', getThreeLatestFeedback);
feedbackRouter.get('/', getAllFeedback);
feedbackRouter.get('/car/:carId', getAllFeedbackByCarId);
feedbackRouter.post('/create', createFeedback);
feedbackRouter.get('/user/:userId', getAllFeedbackByUserId);
feedbackRouter.put('/edit/:id', editFeedback);

module.exports = feedbackRouter;