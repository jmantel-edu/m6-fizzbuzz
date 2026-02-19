function fizzBuzz(n) {
    // Check for Invalid Input
    if (isNaN(n) == true || typeof n == null || n === "" || n % 1 != 0) {
        return "Not a Valid Input";
    }
    if (n % 15 == 0) {
        return("FizzBuzz");
    } else if (n % 5 == 0) {
        return("Buzz");
    } else if (n % 3 == 0) {
        return("Fizz");
    } else {
        return(n);
    }
}

function changeResult(content) { 
    document.getElementById("result").innerHTML = content;
}