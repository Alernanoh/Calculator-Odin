let number1 = "";
let number2 = "";
let operator;
let currentValue;
let operatorcount = 0;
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
		if (number2 == 0) {
			alert("You can't divide by 0");
			clearDisplay();
		} else {
			return divide(number1, number2);
		}
	} else {
		alert("Not a valid operation");
	}
}

// --------------------------------------------------------------Display related functions------------------------------------------------------------------------//
function displayFirstNumber(value) {
	number1 += value;
	display.innerText = number1 || '0';
}
function displaySecondNumber(value) {
	number2 += value;
	display.innerText = number2 || '0';
}

function displayValue(value) {
	display.innerText = value;
}

function clearDisplay() {
	display.innerText = '0' || 0;
}

// --------------------------------------------------------------------------------------"Functiolanity" functions------------------------------------------------------------------------//

function getPressedNumber() {
	for (let i = 0; i < numberPressed.length; i++) {
		numberPressed[i].addEventListener('click', function () {
			let currentNumberPressed = numberPressed[i].innerText;
			if (operator == undefined) {
				displayFirstNumber(currentNumberPressed);
			} else if (operator !== undefined) {
				displaySecondNumber(currentNumberPressed);
			}
		})
	}
}

function getPressedOperator() {
	for (let i = 0; i < operators.length; i++) {
		operators[i].addEventListener('click', function () {
			operatorcount++;
			if (operator == undefined) {
				operator = operators[i].innerText;
			} else if (operator !== undefined) {
				resultForTwoOrMore();
				operator = operators[i].innerText;
			} else if (operatorcount > 1 && number2 == "" && operator !== undefined) {
				alert("please enter a second number");
				clearDisplay();
			}
		})
	}
}

function resultForTwoOrMore() {
	if (number1 !== undefined && operator && number2 !== undefined) {
		number1 = parseInt(number1);
		number2 = parseInt(number2);
		const result = operate(operator, number1, number2);
		displayValue(parseFloat(result).toFixed(9));
		currentValue = result;
		number1 = currentValue;
		number2 = '';
	} else {
		alert("some of the values are undefined");
	}
}

equalButton.addEventListener('click', function () {
	if (number1 !== undefined && operator && number2 !== undefined) {
		number1 = parseInt(number1);
		number2 = parseInt(number2);
		const result = operate(operator, number1, number2);
		currentValue = result;
		displayValue(parseFloat(result).toFixed(9));
		operator = undefined;
		number1 = "";
		number2 = "";
	} else {
		alert("Please enter a valid expression");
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
