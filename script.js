function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const fromUnit = document.getElementById("fromUnit").value;
  const toUnit = document.getElementById("toUnit").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(temp)) {
    resultDiv.innerText = "Please enter a valid number!";
    resultDiv.style.color = "red";
    return;
  }

  let convertedTemp;

  // Convert input to Celsius
  let tempInCelsius;
  switch (fromUnit) {
    case "C":
      tempInCelsius = temp;
      break;
    case "F":
      tempInCelsius = (temp - 32) * 5 / 9;
      break;
    case "K":
      tempInCelsius = temp - 273.15;
      break;
  }

  // Convert from Celsius to desired unit
  switch (toUnit) {
    case "C":
      convertedTemp = tempInCelsius;
      break;
    case "F":
      convertedTemp = (tempInCelsius * 9 / 5) + 32;
      break;
    case "K":
      convertedTemp = tempInCelsius + 273.15;
      break;
  }

  resultDiv.innerText = `Converted Temperature: ${convertedTemp.toFixed(2)}°${toUnit}`;
  resultDiv.style.color = "#333";
}
