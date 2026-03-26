
// Qno 1

var now = new Date();
document.write("Current Date & Time: " + now);


// Qno 2

var now = new Date();
var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

alert("Current Month: " + months[now.getMonth()]);

var now = new Date();
var day = now.getDay();

if (day === 0 || day === 6) {
    alert("It's Fun day");
}


// Qno 3

var now = new Date();
var date = now.getDate();

if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

// Qno 4

var now = new Date();
var minutes = now.getTime() / (1000 * 60);

document.write("Minutes since Jan 1, 1970: " + Math.floor(minutes));


// Qno 5

var now = new Date();
var hours = now.getHours();

if (hours < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

// Qno 6

var refDate = new Date();
var start2015 = new Date("Jan 1, 2015");

var diff = refDate.getTime() - start2015.getTime();
var seconds = Math.floor(diff / 1000);

document.write("Seconds since 2015: " + seconds);

// Qno 7

var date = new Date();
date.setFullYear(date.getFullYear() - 100);

alert("100 years back: " + date);

// Qno 8

var age = prompt("Enter your age:");
var currentYear = new Date().getFullYear();

var birthYear = currentYear - age;

document.write("Your Birth Year is: " + birthYear);





