// c. Initialize the variable

document.write("<h1>Math Expressions</h1>");
var number = 3;

// d. Show initial value
document.write("Initial value: " + number + "<br><br>");

// e. Increment the variable
number++;

// f. Show value after increment
document.write("Value after increment is: " + number + "<br><br>");

// g. Add 7 to the variable
number = number + 7;

// h. Show value after addition
document.write("Value after addition is: " + number + "<br><br>");

// i. Decrement the variable
number--;

// j. Show value after decrement
document.write("Value after decrement is: " + number + "<br><br>");

// k. Show the remainder after dividing by 3
var remainder = number % 3;

document.write("The remainder is: " + remainder + "<br><br><br>");

var ticketPrice = 600;
var totalCost = ticketPrice * 5;

document.write("<h1>Movie Ticket Cost</h1>");
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR" + "<br><br><br>" );


var number = 4;

document.write("<h1>Multiplication Table of " + number + "</h1>");

document.write(number + " x 1 = " + (number * 1) + "<br>");
document.write(number + " x 2 = " + (number * 2) + "<br>");
document.write(number + " x 3 = " + (number * 3) + "<br>");
document.write(number + " x 4 = " + (number * 4) + "<br>");
document.write(number + " x 5 = " + (number * 5) + "<br>");
document.write(number + " x 6 = " + (number * 6) + "<br>");
document.write(number + " x 7 = " + (number * 7) + "<br>");
document.write(number + " x 8 = " + (number * 8) + "<br>");
document.write(number + " x 9 = " + (number * 9) + "<br>");
document.write(number + " x 10 = " + (number * 10) + "<br>" + "<br><br><br>");

// Celsius to Fahrenheit
var celsius = 12;
var fahrenheit = (celsius * 9 / 5) + 32;

// Fahrenheit to Celsius
var fahrenheit2 = 68;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;

// Heading
document.write("<h1>Temperature Converter</h1>");

// Output
document.write(celsius + "°C is " + fahrenheit.toFixed(1) + "°F<br>");
document.write(fahrenheit2 + "°F is " + celsius2.toFixed(0) + "°C" + "<br><br><br>");


// Prices
var priceItem1 = 560;
var priceItem2 = 200;

// Quantities
var quantityItem1 = 2;
var quantityItem2 = 5;

// Shipping Charges
var shippingCharges = 150;

// Total Cost
var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

// Heading
document.write("<h1>Shopping Cart</h1><br>");

// Receipt
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br><br>");

document.write("Shipping Charges " + shippingCharges + "<br><br>");

document.write("Total cost of your order is " + totalCost + " PKR" + "<br><br><br>");

document.write("<h1>Mark Sheet</h1>");

var totalMarks = 1200;
var marksObtained = 950;

var percentage = ((marksObtained / totalMarks) * 100).toFixed(2);

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%" + "<br><br><br>");

document.write("<h1>Currency in PKR</h1>");

var usDollar = 10;
var saudiRiyal = 25;

var totalPKR = (usDollar * 104) + (saudiRiyal * 28);

document.write("Total Currency in PKR: " + totalPKR);

var number = 7 / 3;

alert((number + 5) * 10 / 2);

document.write("<h1>Age Calculator</h1>");

var currentYear = 2026;
var birthYear = 2008;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br><br>");
document.write("They are either " + age2 + " or " + age1 + " years old." + "<br><br><br>");

document.write("<h1>The Geometrizer</h1>");

var radius = 12;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br><br>");

document.write("<h1>Increment and Decrement Expressions</h1>");
document.write("<h2>Result</h2>");

var a = 10;

document.write("The value of a is: " + a + "<br>");
document.write("........................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><br>");

document.write("<h1>Increment / Decrement Expressions</h1>");

var a = 2;
var b = 1;

var result = --a - --b + ++b + b--;

document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br><br>");

document.write("<h1>The Lifetime Supply Calculator</h1><br>");

var favoriteSnack = "Oreo biscuits";
var currentAge = 15;
var maximumAge = 85;
var amountPerDay = 2;

var totalSnacks = (maximumAge - currentAge) * amountPerDay;

document.write("Favorite Snack : " + favoriteSnack + "<br>");
document.write("Current Age : " + currentAge + "<br>");
document.write("Estimated Maximum Age : " + maximumAge + "<br>");
document.write("Amount of snacks per day : " + amountPerDay + "<br><br>");

document.write("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maximumAge);










