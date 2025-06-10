const display = document.getElementById("display");
const numberButtons = document.querySelectorAll("[data-numbers]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const clearButton = document.querySelector("[data-clear]");

let currentInput = "0";
let previousInput = "";
let operation = undefined;
let resetScreen = false;

function updateDisplay() {
  display.textContent = currentInput;
}


