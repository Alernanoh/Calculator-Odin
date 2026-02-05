let number1;
let number2;
let operator;
let currentValue;
let display = document.getElementById('display');
let numberPressed = document.getElementsByClassName('number');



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

function changeDisplay() {
	display.innerText = currentValue || '0';
}

function appendNumber(number) {
	if (currentValue == undefined) {
		currentValue = number;
	} else {
		currentValue += number;
	}
	changeDisplay();

}

for (let button of numberPressed) {
	button.addEventListener('click', function () {
		appendNumber(this.innerText);
	});
}

const operators = document.getElementsByClassName('operator');
for (let operatorButton of operators) {
	operatorButton.addEventListener('click', function () {
		if (currentValue !== undefined) {
			number1 = parseFloat(currentValue);
			operator = this.innerText;
			currentValue = undefined;
		}
	});
}

const equalButton = document.querySelector('.operator-equal');
equalButton.addEventListener('click', function () {
	console.log(number1);
	console.log(number2);
	console.log(currentValue);
	console.log(operator);

	if (number1 !== undefined && operator && currentValue !== undefined) {
		number2 = parseFloat(currentValue);
		const result = operate(operator, number1, number2);
		currentValue = result;
		changeDisplay();
		number1 = undefined;
		operator = undefined;
	} else {
		alert("some of the values are undefined");
	}
});

const clearButton = document.querySelector('.clear');
clearButton.addEventListener('click', function () {
	number1 = undefined;
	number2 = undefined;
	operator = undefined;
	currentValue = undefined;
	changeDisplay();
});



