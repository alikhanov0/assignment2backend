const { getBmiResult } = require('../models/bmiModel');
const { validateInput } = require('../models/bmiValidator');
const { loadView } = require('../views/viewLoader');

async function showForm(req, res, next) {
  try {
    const html = await loadView('index.html');
    res.status(200).type('html').send(html);
  } catch (error) {
    next(error);
  }
}

function calculateBmi(req, res) {
  const input = validateInput(req.body);

  if (input.error) {
    return res.status(400).json({ error: input.error });
  }

  const result = getBmiResult(input.weight, input.height);
  return res.status(200).json(result);
}

module.exports = { showForm, calculateBmi };
