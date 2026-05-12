// Chapter 9-11 "User Input & Conditional Statements";

// Task 1
var city = prompt("Enter your city name:");
if (city.toLowerCase() == "karachi") {
    alert("Welcome to the city of lights!");
};

// Task 2
var gender = prompt("Enter Your Gender")
if (gender.toLowerCase() == "male") {
    alert("Good Morning Sir !")
}else if (gender.toLowerCase() == "female"){
    alert("Good Morning Ma'am !")
}else{
    alert("Transgender")
}

// Task 3
var tarfficSignal = prompt("Enter Traffic Signal")
if (tarfficSignal.toLowerCase() == "red") {
    alert("Must Stop");
} else if(tarfficSignal.toLowerCase() == "yellow") {
     alert("Ready to move");
}else if(tarfficSignal.toLowerCase() == "green") {
     alert("Move now");
}

// Task 4
/////////// A ///////////////////////////////
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
/////////// B ///////////////////////////////
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
////////// C /////////////////////////////////
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
///////// D //////////////////////////////////
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
//////// E //////////////////////////////////
if (true){
alert("True");
}

if (false){
alert("False");
}
////// F //////////////////////////////////
 if("car" < "cat"){
alert("car is smaller than cat");
}


// Task 5
var sub1 = +prompt("Enter marks obtained in Subject 1:");
var sub2 = +prompt("Enter marks obtained in Subject 2:");
var sub3 = +prompt("Enter marks obtained in Subject 3:");
var totalMarks = 300;
var marksObtained = sub1 + sub2 + sub3;
var percentage = (marksObtained / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}
document.writeln("<h1>Marks Sheet</h1><br><br>");
document.writeln("Total Marks: " + totalMarks + "<br>");
document.writeln("Marks Obtained: " + marksObtained + "<br>");
document.writeln("Percentage: " + percentage.toFixed(0) + "%<br>");
document.writeln("Grade: " + grade + "<br>");
document.writeln("Remarks: " + remarks);

// Task 6
var input = +prompt("Check if the number is divisible by 3:");
if (input % 3 === 0) {
    alert(input + " is divisible by 3.");
} else {
    alert(input + " is not divisible by 3.");
}

// Task 7
var input = +prompt("Check if the number is even or odd:");
if (input % 2 === 0) {
    alert(input + " is an even number.");
} else {
    alert(input + " is an odd number.");
}

// Task 8
var temperature = +prompt("Enter the temperature:");
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today's Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}

// Task 9
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /):");
var result;
if (operation === "+") { 
    result = num1 + num2;
} else if (operation === "-") {
    result = num1 - num2;
} else if (operation === "*") {
    result = num1 * num2;
} else if (operation === "/") {
    result = num1 / num2;
} else {
    alert("Invalid operation");
}
alert("The result of " + num1 + " " + operation + " " + num2 + " is: " + result);

// Chapter 12-13 "If…Else & Else If Statements, Testing Set of Conditions"

// Task 1
var number1 = +prompt("Enter Number 1");
if (!number1) {
    alert("You Have To give Some Numbers")
}else if (number1 < 0) {
    alert("give Only Integers")
}else{
    var number2 = +prompt("Enter Number 2")
    if (!number2) {
    alert("You Have To give Some Numbers")
}else if (number2 < 0) {
    alert("give Only Integers")
}else if (number1 > number2){
  alert("Number 1 Is Greater")
}else if(number2 > number1){
  alert("Number 2 Is Greater")
}else if (number1 == number2){
alert("Number 1 And Number 2 are Equal")
}else{
    alert("System Error")
}
}

// Task 2
var userInput = +prompt("Enter Number To Check Positive Or Negative");
if (isNaN(userInput)) {
    alert("Give Only Numbers")
}else if (userInput < 0){
alert("The Number Is Negaitve")
}else if (userInput > 0){
alert("The Number Is Positive")
}else{
alert("The Given Value Is 0")
}

// Task 3
var userInput = prompt("Enter Value To Check Value is Vowel or Consonent");
var vowel = ["a","e","i","o","u"];
if (!isNaN(userInput)) {
    alert("Numbers And Emty Value Are  Not Allowed")
} else if (userInput.length > 1){
    alert("You Can't Give More Than One Aplhabet")
}else if (userInput.toLowerCase() == "a" || userInput.toLowerCase() == "e" || userInput.toLowerCase() == "i" || userInput.toLowerCase() == "o" || userInput.toLowerCase() == "u"){
    alert(`The Given Alphabet ${userInput} Is Vowel`)
}else{
    alert(`The Given Alphabet ${userInput} Is Consonent`)
}


// Task 4
var correctPassword = 888;
var userInput = +prompt("Enter Your Password");
if (userInput == "") {
    alert("Please enter your password")
} else if (userInput == correctPassword){
    alert("Correct! The password you entered matches the original password")
}else{
    alert("Incorrect Password")
}


