const form = document.getElementById('bmi-form');
const resultBox = document.getElementById('result');

const CATEGORY_CLASSES = {
  'Underweight': 'underweight',
  'Normal weight': 'normal',
  'Overweight': 'overweight',
  'Obese': 'obese',
};

function showResult(text, className) {
  resultBox.textContent = text;
  resultBox.className = `result ${className}`;
  resultBox.hidden = false;
}

async function submitForm(event) {
  event.preventDefault();

  const weight = form.weight.value;
  const height = form.height.value;

  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight, height }),
    });
    const data = await response.json();

    if (!response.ok) {
      showResult(data.error, 'error');
      return;
    }

    showResult(`BMI: ${data.bmi} - ${data.category}`, CATEGORY_CLASSES[data.category]);
  } catch (error) {
    showResult('Could not connect to the server.', 'error');
  }
}

form.addEventListener('submit', submitForm);
