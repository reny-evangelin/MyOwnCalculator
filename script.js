
/* ======================================
   1. GET HTML ELEMENTS
====================================== */

const display = document.getElementById("display");

const expression = document.getElementById("expression");

const buttons = document.querySelector(".buttons");


/* ======================================
   2. CALCULATOR VARIABLES
====================================== */

let currentInput = "0";

let firstOperand = null;

let operator = null;

let waitingForSecondOperand = false;

let justCalculated = false;

let completedExpression = "";


/* ======================================
   3. OPERATOR SYMBOLS
====================================== */

function getOperatorSymbol(op) {

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[op] || op;

}


/* ======================================
   4. UPDATE DISPLAY
====================================== */

function updateDisplay() {

    if (currentInput === "Error") {

        expression.textContent = "";

        display.textContent = "Error";

        return;

    }

    if (justCalculated) {

        expression.textContent =
            completedExpression + " =";

        display.textContent = currentInput;

        return;

    }

    if (operator !== null && firstOperand !== null) {

        const symbol = getOperatorSymbol(operator);

        if (waitingForSecondOperand) {

            expression.textContent =
                `${firstOperand} ${symbol}`;

        }

        else {

            expression.textContent =
                `${firstOperand} ${symbol}`;

        }

    }

    else {

        expression.textContent = "";

    }

    display.textContent = currentInput;

}


/* ======================================
   5. FORMAT NUMBERS
====================================== */

function formatNumber(number) {

    if (!Number.isFinite(number)) {

        return null;

    }

    return String(Number(number.toPrecision(12)));

}


/* ======================================
   6. NUMBER INPUT
====================================== */

function inputNumber(number) {

    if (justCalculated) {

        currentInput = "0";

        firstOperand = null;

        operator = null;

        waitingForSecondOperand = false;

        justCalculated = false;

        completedExpression = "";

    }

    if (currentInput === "Error") {

        clearAll();

    }

    if (waitingForSecondOperand) {

        currentInput = number === "." ? "0." : number;

        waitingForSecondOperand = false;

    }

    else if (number === ".") {

        if (!currentInput.includes(".")) {

            currentInput += ".";

        }

    }

    else if (currentInput === "0") {

        currentInput = number;

    }

    else {

        currentInput += number;

    }

    updateDisplay();

}


/* ======================================
   7. MATHEMATICAL CALCULATIONS
====================================== */

function calculate(a, b, op) {

    let result;

    switch (op) {

        case "+":

            result = a + b;

            break;

        case "-":

            result = a - b;

            break;

        case "*":

            result = a * b;

            break;

        case "/":

            if (b === 0) {

                return null;

            }

            result = a / b;

            break;

        default:

            return null;

    }

    return formatNumber(result);

}


/* ======================================
   8. SELECT OPERATOR
====================================== */

function chooseOperator(nextOperator) {

    if (currentInput === "Error") {

        return;

    }

    if (justCalculated) {

        justCalculated = false;

        completedExpression = "";

    }

    const inputValue = Number(currentInput);

    if (operator !== null && waitingForSecondOperand) {

        operator = nextOperator;

        updateDisplay();

        return;

    }

    if (firstOperand === null) {

        firstOperand = inputValue;

    }

    else if (operator !== null) {

        const result = calculate(
            firstOperand,
            inputValue,
            operator
        );

        if (result === null) {

            showError();

            return;

        }

        firstOperand = Number(result);

        currentInput = result;

    }

    operator = nextOperator;

    waitingForSecondOperand = true;

    updateDisplay();

}


/* ======================================
   9. FINAL CALCULATION
====================================== */

function calculateResult() {

    if (
        operator === null ||
        waitingForSecondOperand ||
        currentInput === "Error"
    ) {

        return;

    }

    const secondOperand = Number(currentInput);

    const first = firstOperand;

    const second = secondOperand;

    const symbol = getOperatorSymbol(operator);

    completedExpression =
        `${first} ${symbol} ${second}`;

    const result = calculate(
        first,
        second,
        operator
    );

    if (result === null) {

        showError();

        return;

    }

    currentInput = result;

    firstOperand = Number(result);

    operator = null;

    waitingForSecondOperand = false;

    justCalculated = true;

    updateDisplay();

}


/* ======================================
   10. CLEAR EVERYTHING
====================================== */

function clearAll() {

    currentInput = "0";

    firstOperand = null;

    operator = null;

    waitingForSecondOperand = false;

    justCalculated = false;

    completedExpression = "";

    updateDisplay();

}


/* ======================================
   11. CLEAR CURRENT ENTRY
====================================== */

function clearEntry() {

    if (currentInput === "Error") {

        clearAll();

        return;

    }

    currentInput = "0";

    justCalculated = false;

    updateDisplay();

}


/* ======================================
   12. DELETE LAST DIGIT
====================================== */

function deleteDigit() {

    if (
        currentInput === "Error" ||
        justCalculated
    ) {

        clearAll();

        return;

    }

    if (waitingForSecondOperand) {

        currentInput = "0";

        waitingForSecondOperand = false;

    }

    else {

        currentInput = currentInput.slice(0, -1);

        if (
            currentInput === "" ||
            currentInput === "-"
        ) {

            currentInput = "0";

        }

    }

    updateDisplay();

}


/* ======================================
   13. PERCENTAGE
====================================== */

function calculatePercentage() {

    if (currentInput === "Error") {

        return;

    }

    currentInput = formatNumber(
        Number(currentInput) / 100
    );

    if (currentInput === null) {

        showError();

        return;

    }

    justCalculated = false;

    waitingForSecondOperand = false;

    updateDisplay();

}


/* ======================================
   14. CHANGE SIGN
====================================== */

function changeSign() {

    if (
        currentInput === "Error" ||
        Number(currentInput) === 0
    ) {

        return;

    }

    currentInput = String(-Number(currentInput));

    justCalculated = false;

    waitingForSecondOperand = false;

    updateDisplay();

}


/* ======================================
   15. ERROR HANDLING
====================================== */

function showError() {

    currentInput = "Error";

    firstOperand = null;

    operator = null;

    waitingForSecondOperand = false;

    justCalculated = false;

    completedExpression = "";

    updateDisplay();

}


/* ======================================
   16. BUTTON EVENT HANDLING
====================================== */

buttons.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !buttons.contains(button)) {

        return;

    }

    // Number Buttons
    if (button.dataset.number !== undefined) {

        inputNumber(button.dataset.number);

    }

    // Operator Buttons
    else if (button.dataset.operator) {

        chooseOperator(button.dataset.operator);

    }

    // Function Buttons
    else {

        switch (button.dataset.action) {

            case "clear":

                clearAll();

                break;

            case "clear-entry":

                clearEntry();

                break;

            case "delete":

                deleteDigit();

                break;

            case "percent":

                calculatePercentage();

                break;

            case "sign":

                changeSign();

                break;

            case "calculate":

                calculateResult();

                break;

        }

    }

});


/* ======================================
   17. INITIAL DISPLAY
====================================== */

updateDisplay();
