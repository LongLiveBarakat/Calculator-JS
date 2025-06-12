// Select elements
const display = document.getElementById("display");
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const clearButton = document.querySelector("[data-clear]");

// Calculator state
let currentInput = "0";
let previousInput = "";
let operation = undefined;
let resetScreen = false;

// Update display
function updateDisplay() {
  display.textContent = currentInput;
}

// Handle number input
function appendNumber(number) {
  if (currentInput === "0" || resetScreen) {
    currentInput = number;
    resetScreen = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

// Handle operation selection
function chooseOperation(op) {
  if (currentInput === "") return;
  if (previousInput !== "") {
    calculate();
  }
  operation = op;
  previousInput = currentInput;
  currentInput = "0";
}

// Perform calculation
function calculate() {
  let computation;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev)) return;

  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "−":
      computation = prev - current;
      break;
    case "×":
      computation = prev * current;
      break;
    case "÷":
      computation = prev / current;
      break;
    default:
      return;
  }

  currentInput = computation.toString();
  operation = undefined;
  previousInput = "";
  resetScreen = true;
  updateDisplay();
}

// Clear calculator
function clear() {
  currentInput = "0";
  previousInput = "";
  operation = undefined;
  updateDisplay();
}

// Add event listeners
numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.textContent);
  });
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperation(button.textContent);
  });
});

equalsButton.addEventListener("click", () => {
  calculate();
});

clearButton.addEventListener("click", () => {
  clear();
});

// Initialize display
updateDisplay();
