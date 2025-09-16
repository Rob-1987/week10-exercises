//question 1

function isGreater(a, b) {// Corrected the function name to isGreater
  if (a > b) {// Corrected the comparison operator to >
    return true;// Return true if a is greater than b
  } else {// Return false otherwise
    return false;// Return false if a is not greater than b
  }
}
console.log(isGreater(5, 3));// Output: true because 5 is greater than 3
console.log(isGreater(3, 5));// Output: false because 3 is not greater than 5


//question 2
function maxoftwo(a, b) {// Corrected the function name to maxoftwo
  if (a > b) {// Corrected the comparison operator to >
    return a;// Return a if a is greater than b
  } else {// Return b otherwise
    return b;// Return b if a is not greater than b
  }
}
console.log(maxoftwo(8, 12));// Output: 12 because 12 is greater than 8


//question 3


function classifyyGrade(score) {
 if (score >= 90 && score <= 100) { // Corrected the condition here and if the score is greater than or equal to 90 it will return A
    return "A";
  } else if (score >= 80 && score <= 89) {// Corrected the condition here if the score is between 80 and 89 it will return B
    return "B";
  } else if (score >= 70 && score <= 79) {// Corrected the condition here if the score is between 70 and 79 it will return C
    return "C";
  } else if (score >= 60 && score <= 69) {// Corrected the condition here if the score is between 60 and 69 it will
    return "D";
  } else if (score >= 0 && score < 60) {// Corrected the condition here if the score is less than or equal to 60 it will return F
    return "F";
  }
}

console.log(classifyyGrade(95));// Output: A because 95 is greater than 90
console.log(classifyyGrade(73));// Output: C because 73 is between 70 and 79
console.log(classifyyGrade(45));// Output: F because 45 is less than 60


//question 4

function convertTemperature(temperature, unit) {

  if (unit === "C") {// Check if the unit is Celsius
    return (temperature * 9/5) + 32;// Convert Celsius to Fahrenheit
  } else if (unit === "F") {// Check if the unit is Fahrenheit
    return (temperature - 32) * 5/9;// Convert Fahrenheit to Celsius
  }
}

// Test cases
console.log(convertTemperature(32, "F")); // Output: 0
console.log(convertTemperature(0, "C"));  // Output: 32

//question 5

function classifyAge(age) {
  // Check for negative ages
  if (age < 0) {
    return "Invalid age";
  }
  // Child: age between 0 and 12 (inclusive)
  else if (age >= 0 && age <= 12) {
    return "Child";
  }
  // Teenager: age between 13 and 17 (inclusive)
  else if (age >= 13 && age <= 17) {
    return "Teenager";
  }
  // Adult: age between 18 and 64 (inclusive)
  else if (age >= 18 && age <= 64) {
    return "Adult";
  }
  // Senior: age between 65 and 79 (inclusive)
  else if (age >= 65 && age <= 79) {
    return "Senior";
  }
  // Elderly: age 80 and above
  else if (age >= 80) {
    return "Elderly";
  }
  // Fallback for any other case (should not be reached)
  else {
    return "Invalid age";
  }
}

// Test cases
console.log(classifyAge(15));  // Output: Teenager
console.log(classifyAge(45));  // Output: Adult
console.log(classifyAge(75));  // Output: Senior
console.log(classifyAge(-5));  // Output: Invalid age


///question 6

function inInRange(number, min, max) {

  if (number < min ){
    // check if number is less than min
    return "Number is below range";
  }
  // check if number is greater than max
  else if (number > max) {
    return "Number is above range";
  } 
  // check if number is equal to min
  else if (number == min) {
    return "Number is at the minimum boundary";
  } 
  // check if number is equal to max
  else if (number == max) {
    return "Number is at maximum boundary";
  } 
  // check if number is within range(strictly between min and max)
  else if (number > min && number < max) {
    return "Number is within range";
  }
  // fallback for any other case (should not be reached)
  else {
    return "Invalid input";
  }
}
console.log(inInRange(5, 1, 10));// Output: "Number is within range" 
console.log(inInRange(15, 1, 10));// Output: "Number is above range"
console.log(inInRange(1, 1, 10));// Output: "Number is at the minimum boundary"
console.log(inInRange(10, 1, 10));// Output: "Number is at maximum boundary"