
// Qno 1

function power(a, b) {
    return Math.pow(a, b);
}

document.write(power(2, 3)); 


function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}

document.write(isLeapYear(2020));

// Qno 2

function calcS(a, b, c) {
    return (a + b + c) / 2;
}

function calcArea(a, b, c) {
    var S = calcS(a, b, c);
    return Math.sqrt(S * (S - a) * (S - b) * (S - c));
}

document.write("Area: " + calcArea(3, 4, 5));


// Qno 3

function myIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}

document.write(myIndexOf("hello", "e")); 


// Qno 4

function removeVowels(str) {
    return str.replace(/[aeiouAEIOU]/g, "");
}


document.write(removeVowels("Hello World")); 




