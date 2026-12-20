function toNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return NaN;
}

function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

function validateInput(body) {
  const { weight, height } = body || {};

  if (weight === undefined || height === undefined || weight === '' || height === '') {
    return { error: 'Weight and height are required.' };
  }

  const weightNumber = toNumber(weight);
  const heightNumber = toNumber(height);

  if (!isPositiveNumber(weightNumber) || !isPositiveNumber(heightNumber)) {
    return { error: 'Weight and height must be positive numbers.' };
  }

  return { weight: weightNumber, height: heightNumber };
}

module.exports = { validateInput };
