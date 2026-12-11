const display = document.getElementById("display");
const historyLine = document.getElementById("history");
const keys = document.querySelector(".keys");

let current = "0";
let stored = null;
let operator = null;

let waitingForOperand = false;
let justCalculated = false;

// UPDATE DISPLAY

function render() {
  display.textContent = current;
}

// INPUT NUMBERS

function inputNumber(number) {

  if (waitingForOperand || justCalculated) {

    current = number;

    waitingForOperand = false;
    justCalculated = false;

  } else {

    current = current === "0"
      ? number
      : current + number;

  }

  render();
}

// DECIMAL

function inputDecimal() {

  if (waitingForOperand || justCalculated) {

    current = "0.";

    waitingForOperand = false;
    justCalculated = false;

  } else if (!current.includes(".")) {

    current += ".";

  }

  render();
}

// MATHEMATICAL OPERATIONS

function calculate(a, b, op) {

  switch (op) {

    case "+":
      return a + b;

    case "−":
      return a - b;

    case "×":
      return a * b;

    case "÷":
      return b === 0 ? null : a / b;

    default:
      return b;

  }

}

// FORMAT RESULTS

function format(value) {

  if (!Number.isFinite(value)) {
    return "Error";
  }

  return String(
    Number.parseFloat(value.toPrecision(11))
  );

}

// SELECT OPERATOR

function chooseOperator(nextOperator) {

  const inputValue = Number(current);

  if (operator && !waitingForOperand) {

    const result = calculate(
      stored,
      inputValue,
      operator
    );

    if (result === null) {

      current = "Cannot divide by zero";

      stored = null;
      operator = null;
      waitingForOperand = true;

      historyLine.textContent = "";

      render();
      return;

    }

    current = format(result);
    stored = result;

    render();

  } else {

    stored = inputValue;

  }

  operator = nextOperator;

  waitingForOperand = true;
  justCalculated = false;

  historyLine.textContent =
    `${format(stored)} ${operator}`;

}

// EQUALS

function equals() {

  if (!operator || stored === null) {
    return;
  }

  const second = Number(current);

  const result = calculate(
    stored,
    second,
    operator
  );

  historyLine.textContent =
    `${format(stored)} ${operator} ${format(second)} =`;

  current = result === null
    ? "Cannot divide by zero"
    : format(result);

  stored = null;
  operator = null;

  waitingForOperand = true;
  justCalculated = true;

  render();
}

// CLEAR ALL

function clearAll() {

  current = "0";
  stored = null;
  operator = null;

  waitingForOperand = false;
  justCalculated = false;

  historyLine.textContent = "";

  render();
}

// OTHER FUNCTIONS

function handleAction(action) {

  if (action === "clear") {
    clearAll();
  }

  if (action === "decimal") {
    inputDecimal();
  }

  if (action === "equals") {
    equals();
  }

  if (
    action === "sign" &&
    current !== "0" &&
    !Number.isNaN(Number(current))
  ) {

    current = format(Number(current) * -1);
    render();

  }

  if (
    action === "percent" &&
    !Number.isNaN(Number(current))
  ) {

    current = format(Number(current) / 100);
    render();

  }

}

// BUTTON CLICK EVENTS

keys.addEventListener("click", event => {

  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.number !== undefined) {

    inputNumber(button.dataset.number);

  } else if (button.dataset.operator) {

    chooseOperator(button.dataset.operator);

  } else if (button.dataset.action) {

    handleAction(button.dataset.action);

  }

});

// KEYBOARD SUPPORT

document.addEventListener("keydown", event => {

  if (/^[0-9]$/.test(event.key)) {

    inputNumber(event.key);

  }

  else if (event.key === ".") {

    inputDecimal();

  }

  else if (
    event.key === "Enter" ||
    event.key === "="
  ) {

    event.preventDefault();
    equals();

  }

  else if (event.key === "Escape") {

    clearAll();

  }

  else if (event.key === "+") {

    chooseOperator("+");

  }

  else if (event.key === "-") {

    chooseOperator("−");

  }

  else if (event.key === "*") {

    chooseOperator("×");

  }

  else if (event.key === "/") {

    event.preventDefault();
    chooseOperator("÷");

  }

  else if (event.key === "%") {

    handleAction("percent");

  }

  else if (event.key === "Backspace") {

    if (!waitingForOperand && current.length > 1) {

      current = current.slice(0, -1);

    } else if (!waitingForOperand) {

      current = "0";

    }

    render();

  }

});

// INITIAL DISPLAY

render();