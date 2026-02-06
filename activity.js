/*
JavaScript Functions Boot Camp
Complete each TODO. Run often.
*/

// Simple test helper (so we can verify quickly)
function test(label, actual, expected) {
    const pass = actual === expected;
    console.log(`${pass ? "✅" : "❌"} ${label} | got: ${actual} | expected: ${expected}`);
}

// ------------------------------------------------------------
// PART A: Warm-up (no parameters)
// ------------------------------------------------------------

/*
A1:
Create a function named sayHello that prints: Hello!
Then CALL it 2 times.
*/

function sayHello() {
    return console.log("Hello!");
}
sayHello();
sayHello();

// ------------------------------------------------------------
// PART B: Parameters + Arguments
// ------------------------------------------------------------

/*
B1:
Write a function named shout that takes 1 parameter: word
It should RETURN the word in all caps.
Example: shout("hey") -> "HEY"
*/
function shout(word) {
    return word.toLocaleUpperCase();
}


/*
B2:
Write a function named fullName that takes (first, last)
Return "first last" with a single space between.
Example: fullName("Ada", "Lovelace") -> "Ada Lovelace"
*/
function fullName(first, last) {
    return first + " " + last;
}


/*
B3:
Write a function named isEven that takes (n)
Return true if n is even, false otherwise.
Hint: use the % operator.
*/
function isEven(n) {
    return n % 2 === 0;
}

// isEvenLambda = n => n % 2 === 0


// ------------------------------------------------------------
// PART C: Return values used later
// ------------------------------------------------------------

/*
C1:
Write a function named add that takes (a, b)
Return the sum.
*/
function add(a, b) {
    return a + b;
}


/*
C2:
Write a function named average that takes (a, b)
Return the average of the two numbers.
Example: average(10, 20) -> 15
*/
function average(a, b) {
    return a + b / 2;
}


// ------------------------------------------------------------
// PART D: Small logic inside functions
// ------------------------------------------------------------

/*
D1:
Write a function named clamp that takes (value, min, max)
- If value < min, return min
- If value > max, return max
- Otherwise return value
*/
function clamp(value, min, max) {
    if (value > max){
        return max;
    }else if (value < min){
        return min;
    }
    return value
}


/*
D2:
Write a function named repeatWord that takes (word, times)
Return a single string where word is repeated times times with "-" between.
Example: repeatWord("go", 3) -> "go-go-go"
Hint: loop
*/
function repeatWord(word, times) {
    let dashWord = word + "-"
    return dashWord.repeat(times);
}


// ------------------------------------------------------------
// PART E: Function expression
// ------------------------------------------------------------

/*
E1:
Create a function expression stored in a const named subtract.
It should take (a, b) and RETURN a - b.
*/
const subtract = function(a, b) {
    return a - b;
};


// ------------------------------------------------------------
// PART F: Tiny “real world” mini-task
// ------------------------------------------------------------

/*
You are building a points system for a simple game.

F1:
Write a function named calculateScore that takes (coins, gems)
Rules:
- Each coin is worth 10 points
- Each gem is worth 50 points
Return total score.

*/

function calculateScore(coins, gems) {
    return gems * 50 + coins * 10;
}

/*
F2:
Write a function named scoreMessage that takes (name, score)
Return: "<name>'s score is <score>."
Example: scoreMessage("Nick", 120) -> "Nick's score is 120."
*/
function scoreMessage(name, score) {
    return `${name}'s score is ${score}`;
}


// Final output check (should be readable)
const finalScore = calculateScore(5, 1);
console.log(scoreMessage("Player1", finalScore));