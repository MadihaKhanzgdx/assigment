Chapter : 10

               Question : 1
              
//    (  "A" )
// var a = 4;
// if (++a === 5) {
//   alert("given condition for variable a is true"); 
// }

    // ( "B" )
// var b = 82;
// if (b++ === 83) {
//   alert("given condition for variable b is true"); 
// }

    //  ("C") 
// var c = 12;
// if (c++ === 13) {
//   alert("condition 1 is true"); 
// }
// if (c === 13) {
//   alert("condition 2 is true"); 
// }
// if (++c < 14) {
//   alert("condition 3 is true"); 
// }
// if (c === 14) {
//   alert("condition 4 is true"); 
// }

    // ( "D" )
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) 
//   alert("The cost equals"); 

// e
// if (true) {
//   alert("True"); 
// }
// if (false) {
//   alert("False"); 
// }

// ("F")
// if ("car" < "cat") {
//   alert("car is smaller than cat"); 
// }
                          
                                Question : 2

// var secret = 7; 
// var guess = +prompt("Guess the secret number (1–10):");

// if (guess === secret) {
//   alert("Bingo! Correct answer");
// } else if (guess + 1 === secret) {
//   alert("Close enough to the correct answer");
// } else {
//   alert("Try again!");
// }

                                    Question : 3


// var num = +prompt("Enter a number:");
// if (num % 3 === 0) {
//   alert(num + " is divisible by 3");
// } else {
//   alert(num + " is not divisible by 3");
// }
       
                                          Question : 4


// var number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//   alert(number + " is Even");
// } else {
//   alert(number + " is Odd");
// }
  
                                         Question : 5
                         
// var temp = +prompt("Enter the temperature:");

// if (temp > 40) {
//   alert("It is too hot outside.");
// } else if (temp > 30) {
//   alert("The Weather today is Normal.");
// } else if (temp > 20) {
//   alert("Today’s Weather is cool.");
// } else if (temp > 10) {
//   alert("OMG! Today’s weather is so Cool.");
// }                                         
 
                                          Question : 6

// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var op = prompt("Enter operation (+, -, *, /, %):");

// var result;

// if (op === "+") {
//   result = num1 + num2;
// } else if (op === "-") {
//   result = num1 - num2;
// } else if (op === "*") {
//   result = num1 * num2;
// } else if (op === "/") {
//   result = num1 / num2;
// } else if (op === "%") {
//   result = num1 % num2;
// } else {
//   result = "Invalid operation";
// }

// alert("Result = " + result);
                                           
                                            Chapter : 12
                                            Question : 1

// var char = prompt("Enter a character: ");
// var code = char.charCodeAt(0);

// if (code >= 48 && code <= 57) {
//   alert("Input is a Number");
//    } else if (code >= 65 && code <= 90) {
//   alert("Input is an Uppercase Letter");
//   } else if (code >= 97 && code <= 122) {
//   alert("Input is a Lowercase Letter");
// } else {
//   alert("Other Character");
//   }
                                             Question : 2

// var num1 = +prompt("Enter first integer:");
// var num2 = +prompt("Enter second integer:");

 // if (num1 > num2) {
 //   alert(num1 + " is larger");
  // } else if (num2 > num1) {
 //   alert(num2 + " is larger");
  // } else {
//   alert("Both numbers are equal");
// }
   
                                             Question : 3

// var num = +prompt("Enter a number:");

// if (num > 0) {
//   alert("Number is Positive");
//   } else if (num < 0) {
//   alert("Number is Negative");
//     } else {
//   alert("Number is Zero");
// }
 
                                       Question : 4

// var correctPassword = "12345";
// var userPassword = prompt("Enter your password:");

// if (!userPassword) {
//   alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//   alert("Correct! The password you entered matches the original password");
// } else {
//   alert("Incorrect password");
// }