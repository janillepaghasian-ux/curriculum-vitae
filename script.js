
const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');
const buttons = document.querySelector('.buttons');

let current = '0';
let previous = '';
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentDisplay.textContent = current;
    previousDisplay.textContent = previous;
}

function inputNumber(number) {
    if (current === 'Error') clearAll();

    if (shouldReset) {
        current = number;
        shouldReset = false;
    } else {
        current = current === '0' ? number : current + number;
    }

    updateDisplay();
}

function inputDecimal() {
    if (current === 'Error') clearAll();

    if (shouldReset) {
        current = '0';
        shouldReset = false;
    }

    if (!current.includes('.')) {
        current += '.';
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (current === 'Error') return;

    if (operator && !shouldReset) {
        calculate();
    }

    previous = current;
    operator = nextOperator;
    shouldReset = true;

    updateDisplay();
}

function calculate() {
    if (!operator || shouldReset) return;

    const first = Number(previous);
    const second = Number(current);
    let result;

    switch (operator) {
        case '+':
            result = first + second;
            break;
        case '-':
            result = first - second;
            break;
        case '×':
            result = first * second;
            break;
        case '÷':
            if (second === 0) {
                current = 'Error';
                previous = 'Cannot divide by zero';
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;
        case '%':
            result = first % second;
            break;
        default:
            return;
    }

    if (!Number.isFinite(result)) {
        current = 'Error';
    } else {
        current = String(Number(result.toPrecision(12)));
    }

    previous = '';
    operator = null;
    shouldReset = true;

    updateDisplay();
}

function clearAll() {
    current = '0';
    previous = '';
    operator = null;
    shouldReset = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldReset || current === 'Error') {
        current = '0';
        shouldReset = false;
    } else {
        current = current.length > 1
            ? current.slice(0, -1)
            : '0';
    }

    updateDisplay();
}

buttons.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {
        case 'clear':
            clearAll();
            break;
        case 'delete':
            deleteNumber();
            break;
        case 'decimal':
            inputDecimal();
            break;
        case 'calculate':
            calculate();
            break;
    }
});

// Keyboard support
document.addEventListener('keydown', event => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
    } else if (key === '.') {
        inputDecimal();
    } else if (key === '+') {
        chooseOperator('+');
    } else if (key === '-') {
        chooseOperator('-');
    } else if (key === '*') {
        chooseOperator('×');
    } else if (key === '/') {
        event.preventDefault();
        chooseOperator('÷');
    } else if (key === '%') {
        chooseOperator('%');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteNumber();
    } else if (key === 'Escape') {
        clearAll();
    }
});

updateDisplay();
