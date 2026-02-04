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
	//takes an operator and two numbers, then calls one of the above functions
	if (operator == "+") {
		add(number1, number2);
	} else if (operator == "-") {
		substract(number1, number2);
	} else if (operator == "*") {
		multiply(number1, number2);
	} else if (operator == "/") {
		divide(number1, number2);
	} else {
		alert("Not a valid operation");
	}
}

function changeDisplay() {
	//get the logic to change the display
}

function appendNumber(number) {
	//get the logic for putting the numbers in the display

}
