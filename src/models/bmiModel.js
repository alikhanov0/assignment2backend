const CATEGORIES = [
  { limit: 18.5, name: 'Underweight' },
  { limit: 25, name: 'Normal weight' },
  { limit: 30, name: 'Overweight' },
  { limit: Infinity, name: 'Obese' },
];

function calculateBmi(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  return CATEGORIES.find((item) => bmi < item.limit).name;
}

function getBmiResult(weight, height) {
  const bmi = calculateBmi(weight, height);
  return {
    bmi: Number(bmi.toFixed(2)),
    category: getCategory(bmi),
  };
}

module.exports = { calculateBmi, getCategory, getBmiResult };
