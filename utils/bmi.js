function calculateBmi(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', cls: 'underweight' };
  if (bmi < 25) return { name: 'Normal weight', cls: 'normal' };
  if (bmi < 30) return { name: 'Overweight', cls: 'overweight' };
  return { name: 'Obese', cls: 'obese' };
}

module.exports = { calculateBmi, getCategory };