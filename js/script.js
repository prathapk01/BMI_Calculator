const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const calculateBtn = document.getElementById("calculate-btn");
const resultText = document.getElementById("result");

function calculateBMI() {
  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  if (Number.isNaN(weight) || Number.isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
    resultText.textContent = "Please enter valid positive numbers for weight and height.";
    return;
  }

  const heightMeters = heightCm / 100;
  const bmi = weight / (heightMeters * heightMeters);

  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  resultText.textContent = `Your BMI is ${bmi.toFixed(2)} (${category}).`;
}

calculateBtn.addEventListener("click", calculateBMI);
