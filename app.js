function getNumbers() {
    const value1 = document.getElementById("num1").value.trim();
    const value2 = document.getElementById("num2").value.trim();

    if (value1 === "" || value2 === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    const num1 = Number(value1);
    const num2 = Number(value2);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        showResult("Please enter valid numbers.");
        return null;
    }

    return { num1, num2 };
}

function showResult(message) {
    document.getElementById("result").textContent = message;
}

function add() {
    const numbers = getNumbers();
    if (numbers === null) return;

    const result = numbers.num1 + numbers.num2;
    showResult("Addition: " + result);
}

function subtract() {
    const numbers = getNumbers();
    if (numbers === null) return;

    const result = numbers.num1 - numbers.num2;
    showResult("Subtraction: " + result);
}

function multiply() {
    const numbers = getNumbers();
    if (numbers === null) return;

    const result = numbers.num1 * numbers.num2;
    showResult("Multiplication: " + result);
}

function divide() {
    const numbers = getNumbers();
    if (numbers === null) return;

    if (numbers.num2 === 0) {
        showResult("Cannot divide by zero!");
        return;
    }

    const result = numbers.num1 / numbers.num2;
    showResult("Division: " + result);
}

function clearCalculator() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    showResult("Result will appear here");
}