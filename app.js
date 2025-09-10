// STRING METHODS
// Chapter # 21-25

// Q:1

// // Declare a variable and assign first name
// var firstName = "Waqar";

// // Declare another variable and assign last name
// var lastName = "Ali";

// // Merge both variables into a new variable called fullName
// // Using + operator to concatenate (join) strings with a space in between
// var fullName = firstName + " " + lastName;

// // Show an alert message with a welcome text and the full name
// alert("Welcome, " + fullName);



// Q:2

// Ask the user to enter their favourite phone name using a prompt box
var favouritePhone = prompt("Enter your favourite phone name: ");

// Display the message with the phone name entered by the user
// "<br>" is used to add a line break in the browser output
document.write("My favourite phone is " + favouritePhone + "<br>");

// Display the length (number of characters) of the string entered by the user
// The .length property gives the total characters in the string
document.write("Length of string: " + favouritePhone.length + "<br>");



// Q:3
// Declare a variable and assign the string value "Pakistani"
var countryName = "Pakistani";
// Display the string with bold formatting using <> tags
// Also add a line break <br> for better output format
document.write("<b> String: " + countryName + "<br> </b>");

// Find the index (position) of the first occurrence of the letter 'n'
// .indexOf('n') returns the position number (starting from 0)
// Display the result in bold and add a line brea
document.write("<b> index of 'n': " + countryName.indexOf('n') + "</b><br>")


// Q:4
// Store a string in variable
var greet = "Hello World";
// Show the string
document.write("<b> String: " + greet + "<br> </b>");
// Show last index of 'l' (searches from end of string)
document.write("<b> Last index of 'l': " + greet.lastIndexOf('l') + "<br> </b>");



// Q:5
// Declare a variable and assign the string value "Pakistani"
var countryName1 = "Pakistani";
// Display the string with bold formatting using <br> tags
// Also add a line break <br> for better output format
document.write("<b> String: " + countryName1 + "<br> </b>");

//  Find the character at index 3 of the string
// Indexing starts from 0, so index 3 means the 4th character
// Display the result in bold and add a line break
document.write("<b> Character at index 3:" + countryName1[3] + "</b><br>");



// Q:6
// // Declare a variable and assign first name
// var firstName = "Waqar";
// // Declare another variable and assign last name
// var lastName = "Ali";
// // Merge both variables into a new variable called fullName
// // Using concat() method to join strings (adds a space manually between them)
// var fullName = firstName.concat (" ", lastName);

// // Show an alert message with a welcome text and the full name
// alert("Welcome, " + fullName);


// Q:7
// Declare a variable with the word "Hyderabad"
var city = "Hyderabad";

// Replace "Hyder" with "Islam" using the replace() method
var newCity = city.replace("Hyder", "Islam");

// Display original string
document.write("<b>City: " + city + "<br></b>");

// Display updated string
document.write("<b>After replacement: " + newCity + "</b> <br>");



// Q:8
// Declare a string variable with a sentence
var message ="Ali and Sami are best friends. They play cricket and football together.";
// Replace all occurrences of "and" with "&" using replaceAll() method
// replaceAll() searches the entire string and replaces every match
// var replacedAllAnds = message.replaceAll("and", "&") 
// or
// Replace all occurrences of "and" with "&" using a regular expression
// /and/g → the 'g' flag means "global", so it replaces every match in the string
var replacedAllAnds = message.replace(/and/g, "&");
// Display the updated string in the browser
document.write(replacedAllAnds + "<br />");



// Q:9
// Declare a string variable with numeric characters
var str = "472";
// Display the value as a string
document.write("<b>Value: " + str + "</b> <br /> ");
// Display the data type of the variable (string)
document.write("<b>Type: " + (typeof str) + "</b> <br /> ");
// document.write("<b>Value: " + str + "</b> <br /> ")
// document.write("<b>Type: " + (typeof (Number(str))) + "</b> <br /> ")
// 
// document.write("<b>Type: " + (typeof (parseInt(str))) + "</b> <br /> ")

// Convert the string into a number using Number() function
var strToNumber = Number(str);
// Display the value after conversion
document.write("<b>Value: " + strToNumber + "</b> <br /> ");
// Display the new data type (number)
document.write("<b>Type: " + (typeof strToNumber) + "</b> <br /> ");



// Q:10
// var userprompt = prompt("Enter a word to get its upper case: ")
// document.write("<b> User input: " + userprompt + "</b> <br />")
// document.write("<b>Upper Case: " + userprompt.toUpperCase() + "</b> <br />")

// Take user input using prompt
var userInput = prompt("Enter any text:");

// Convert the input into capital letters using toUpperCase()
var upperCaseInput = userInput.toUpperCase();

// Display the original input
document.write("<b>User Input: </b>" + userInput + "<br>");

// Display the converted input
document.write("<b>Upper Case: </b>" + upperCaseInput + "<br />");



// Q:11
// Take user input using prompt
var titleCaseUser = prompt("Enter any text to get title case: ");

// Convert the input into Title Case
// 1. Split the string into words (using space as separator)
// 2. For each word → make first letter uppercase and the rest lowercase
// 3. Join all words back into a single string with spaces
var titleCase = titleCaseUser
  .split(" ")
  .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
  .join(" ");

// Display the original user input
document.write("<b>User Input: </b>" + titleCaseUser + "<br>");

// Display the converted input in Title Case
document.write("<b>Title Case: </b>" + titleCase + "<br />");


// or manualy
// Take user input
// var userInput = prompt("Enter any text to get title case:");

// // Convert everything to lowercase first
// var lowerInput = userInput.toLowerCase();

// // Capitalize only the first character, then add the rest of the string
// var titleCase = lowerInput.charAt(0).toUpperCase() + lowerInput.slice(1);

// // Show results
// document.write("<b>User Input: </b>" + userInput + "<br>");
// document.write("<b>Title Case (manual, first word only): </b>" + titleCase + "<br>");

//or loop
// Take user input
// var userInput = prompt("Enter any text to get title case:");

// // Convert to lowercase and split into words
// var words = userInput.toLowerCase().split(" ");
// var titleCase = "";

// // Loop through each word and manually capitalize
// for (var i = 0; i < words.length; i++) {
//   titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
// }

// // Trim the last space
// titleCase = titleCase.trim();

// // Show results
// document.write("<b>User Input: </b>" + userInput + "<br>");
// document.write("<b>Title Case (manual with loop): </b>" + titleCase + "<br>");



// Q:12
// Declare a number variable
var num = 35.36;

// Convert the number into a string
var numString = num.toString();

// Remove the dot by replacing "." with an empty string
var result = numString.replace(".", "");

// Display the original number
document.write("<b>Number: </b>" + num + "<br>");

// Display the string after removing the dot
document.write("<b>Result: " + result + " <br /> </b>");


// // other
// // Declare a number variable
// var num = 35.36;

// // Convert the number to string and split at the dot
// var parts = num.toString().split(".");

// // Join the parts together (removes the dot)
// var result = parts.join("");

// // Display results
// document.write("<b>Number: </b>" + num + "<br>");
// document.write("<b>Result: </b>" + result);




// Q:13
// Take user input
var username = prompt("Enter your username:");

// flag for invalid characters
var invalidChars = [33, 44, 46, 64];
//  ASCII Codes of ! , . @

// Loop through username charcaters

for(var i = 0; i < username.length; i++){
  if (invalidChars.includes(username.charCodeAt(i))){
     alert("Please enter a valid username without special characters [@ . , !]");
        username = prompt("Enter a valid username:"); // ask again
        break; // stop checking once invalid char is found
  }
}

document.write("<b>Final Username:</b> " + username + "<br>");




Q:14

// Array of items
var items = ["cake", "apple pie", "cookie", "chips", "patties"];

// Take user input and convert to lowercase
var userInput = prompt("Welcome! What do you want to order?").toLowerCase();

// Flag to check if item is found
var found = false;

// Loop through the array
for (var i = 0; i < items.length; i++) {
    if (items[i].toLowerCase() === userInput) {
        found = true;
        break; // stop loop if item found
    }
}

// Show result
if (found) {
    alert(userInput + " is available in our bakery.");
} else {
    alert("We are sorry! " + userInput + " is not available in our bakery.");
}



// Q:15
var password = prompt("Enter your password:");

// Check length
if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
} 
// Check first character
else if (password[0] >= '0' && password[0] <= '9') {
    alert("Password should not start with a number.");
} 
// Check if contains at least one letter and one number
else if (!(/[a-zA-Z]/.test(password) && /[0-9]/.test(password))) {
    alert("Password must contain both letters and numbers.");
} 
else {
    alert("Password accepted!");
}



// Q:16
// Original string
var university = "University of Karachi";

// Convert string to array using split('') to split each character
var arr = university.split('');

// / Display each element
document.write("<b>Array elements:</b><br>");
for (var i = 0; i < arr.length; i++){
  document.write(arr[i] + "<br>")
}


// Q:17
// Ask user for input
var userInput = prompt("Enter any text:");

// // Get the last character
// var lastChar = userInput[userInput.length - 1];

// or
// Get the last character using charAt()
var lastChar = userInput.charAt(userInput.length - 1);

// Display the result
document.write("<b>Last character:</b> " + lastChar);



// Q:18
// Original string
var str = "The quick brown fox jumps over the lazy dog";

// Convert to lowercase to make search case-insensitive
var lowerStr = str.toLowerCase();

// Split string into words
var words = lowerStr.split(" ");

// Initialize counter
var count = 0;

// Loop through words and count occurrences of "the"
for (var i = 0; i < words.length; i++){
  if(words[i] === "the"){
    count++
  }
}


// Display result
document.write("<b>Text:</b> " + str + "<br>");
document.write("<b>Number of occurrences of 'the':</b> " + count + "<br \>");









// MATH METHODS
// Assignment # 26-30
// Q:1
// Take user input and convert it to a number using unary plus (+)
var positiveNum = +prompt("Enter a positive number:");

// Display the original number
document.write("<b>Number:</b> " + positiveNum + "<br>");

// Display the rounded value using Math.round()
document.write("<b>Round off value:</b> " + Math.round(positiveNum) + "<br>");

// Display the floor value using Math.floor() (rounds down)
document.write("<b>Floor value:</b> " + Math.floor(positiveNum) + "<br>");

// Display the ceil value using Math.ceil() (rounds up)
document.write("<b>Ceil value:</b> " + Math.ceil(positiveNum) + "<br>");



// Q:2
// Take user input and convert it to a number using unary plus (+)
var negativeNum = +prompt("Enter a Negative number:");

// Display the original number
document.write("<b>Number:</b> " + negativeNum + "<br>");

// Display the rounded value using Math.round()
document.write("<b>Round off value:</b> " + Math.round(negativeNum) + "<br>");

// Display the floor value using Math.floor() (rounds down)
document.write("<b>Floor value:</b> " + Math.floor(negativeNum) + "<br>");

// Display the ceil value using Math.ceil() (rounds up)
document.write("<b>Ceil value:</b> " + Math.ceil(negativeNum) + "<br>");



// Q:3
// Take user input and convert it to a number
var absNum = +prompt("Enter a number to see its absolute value:");

// Display the absolute value using Math.abs()
document.write("The absolute value of " + absNum + " is " + Math.abs(absNum) + "<br />");



// Q:4
// Simulate dice roll
// Math.random() generates a number between 0 (inclusive) and 1 (exclusive)
// Multiply by 6 and use Math.floor() to get integer between 0-5, then add 1 to get 1-6
var diceValue = Math.floor(Math.random() * 6) + 1;

// Display the dice value in the browser
document.write("<b>Random Dice value:</b> " + diceValue);


// Q:5
// Simulate coin toss
// Math.random() generates a number between 0 (inclusive) and 1 (exclusive)
// Multiply by 2 and use Math.floor() to get 0 or 1
var coin = Math.floor(Math.random() * 2) + 1;

// Determine result based on random value
// var result = coin === 2 ? "Heads" : "Tails";

var result;
if (coin === 1){
  result = "Tails"
} else{
  result = "Heads"
}

// Display the result in the browser
document.write("<b>"+ coin + "</b> <br />" + "<b>Coin toss result:</b> " + result + "<br \>");



// Q:6
// Generate a random number between 0 (inclusive) and 1 (exclusive)
// Multiply by 100 to scale it to 0-100, then round to nearest integer
// Add 1 to shift range from 0-100 to 1-101 (so effectively 1-100)
var randomNumbers = Math.round(Math.random() * 100) + 1;

// Display the random number in the browser
document.write("<b>Random number between 1 and 100:</b> " + randomNumbers + "<br>");


// Q:7
// Ask user about their weight
var userWeight = prompt("Enter your weight:");

// Parse the numeric part using parseFloat()
var weight = parseFloat(userWeight);

// Display the weight in the browser
document.write("Your weight is: <b>" + weight + " kilograms</b>");


// Q:8
// Generate a random secret number between 1 and 10
var secretNumber = Math.floor(Math.random() * 10) + 1;

// Ask user to guess the number
var userGuess = +prompt("Guess the secret number (between 1 and 10):");

// Check if user guessed correctly
if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Sorry! The secret number was " + secretNumber + ". Try again!");
}
