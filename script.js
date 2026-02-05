let number1 = "";
let number2 = 0;
let operator;
let currentValue;
const display = document.getElementById('display');
const numberPressed = document.getElementsByClassName('number');
const operators = document.getElementsByClassName('operator');
const equalButton = document.querySelector('.operator-equal');
const clearButton = document.querySelector('.clear');

// -----------------------------------------------------Funcitons for the operations and also to operate based on the operations assigned.--------------------------------------------------------//
function add(number1, number2) {
	let result = number1 + number2;
	return result;
}

function substract(number1, number2) {
	let result = number1 - number2;
	return result;
}

function multiply(number1, number2) {
	let result = number1 * number2;
	return result;
}

function divide(number1, number2) {
	let result = number1 / number2;
	return result;
}

function operate(operator, number1, number2) {
	if (operator == "+") {
		return add(number1, number2);
	} else if (operator == "-") {
		return substract(number1, number2);
	} else if (operator == "x") {
		return multiply(number1, number2);
	} else if (operator == "/") {
		return divide(number1, number2);
	} else {
		alert("Not a valid operation");
	}
}

// --------------------------------------------------------------Display related functions------------------------------------------------------------------------//
function displayFirstNumber(value) {
	number1 += value;
	display.innerText = number1 || '0';
	return number1;
}

function displaySecondNumber(value) {
	number2 += value;
	display.innerText = number2 || '0';
	return number2;
}

function displayResult(value) {
	display.innerText = value;
}

function clearDisplay() {
	display.innerText = '0';
}

// --------------------------------------------------------------------------------------"Functiolanity" functions------------------------------------------------------------------------//

function getPressedNumber() {
	for (let i = 0; i < numberPressed.length; i++) {
		numberPressed[i].addEventListener('click', function () {
			currentValue = numberPressed[i].innerText;
			if (operator == undefined) {
				displayFirstNumber(currentValue);
			} else if (operator !== undefined) {
				displaySecondNumber(currentValue);
			}
		})
	}
}

function getPressedOperator() {
	for (let i = 0; i < operators.length; i++) {
		operators[i].addEventListener('click', function () {
			operator = operators[i].innerText;
		})
	}
}

equalButton.addEventListener('click', function () {
	if (number1 !== undefined && operator && number2 !== undefined) {
		number1 = parseInt(number1);
		number2 = parseInt(number2);
		const result = operate(operator, number1, number2);
		currentValue = result;
		displayResult(result);
		number1 = '';
		number2 = ''
		operator = undefined;
	} else {
		alert("some of the values are undefined");
	}
});

clearButton.addEventListener('click', function () {
	number1 = '';
	number2 = '';
	operator = undefined;
	currentValue = '0';
	clearDisplay();
});

getPressedNumber();
getPressedOperator();
