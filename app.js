// Qno 1

var number = +prompt("Enter a positive number:");

    
    document.write("Number: " + number + "<br>");
    document.write("Round off value: " + Math.round(number) + "<br>");
    document.write("Floor value: " + Math.floor(number) + "<br>");
    document.write("Ceil value: " + Math.ceil(number) + "<br>");



// Qno 2
var num = parseFloat(prompt("Enter a negative floating point number:"));

document.write("Number: " + num + "<br>");

// Round off value
document.write("Round off value: " + Math.round(num) + "<br>");

// Floor value
document.write("Floor value: " + Math.floor(num) + "<br>");

// Ceil value
document.write("Ceil value: " + Math.ceil(num));



// Qno 3

var num = parseFloat(prompt("Enter a number:"));


var absValue = Math.abs(num);


document.write("The absolute value of " + num + " is " + absValue);





// Qno 4
var diceValue = Math.floor(Math.random() * 6) + 1;


document.write("Random Dice Value: " + diceValue);



// Qno 5
var toss = Math.floor(Math.random() * 2);


if (toss === 0) {
    document.write("Coin Toss Result: Heads");
} else {
    document.write("Coin Toss Result: Tails");
}





// Qno 6
var randomNum = Math.floor(Math.random() * 100) + 1;

document.write("Random Number between 1 and 100: " + randomNum);







// Qno 7
var weight = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

var parsedWeight = parseFloat(weight);


document.write("Your weight is: " + parsedWeight + " kilograms");





