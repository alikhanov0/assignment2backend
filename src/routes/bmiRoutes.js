const express = require('express');
const { showForm, calculateBmi } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', showForm);
router.post('/calculate-bmi', calculateBmi);

module.exports = router;
