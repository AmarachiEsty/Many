// Create a Counter Variable
var count = 0;

// Get the HTML Element
var display = document.getElementById("count");

// Increment function
function increment() {
    count++;
    display.innerHTML = count;
}

// Decement function
function decrement() {
    count--;
    display.innerHTML = count;
}

// Reset Function
function reset() {
    count = 0;
    display.innerHTML = count;
}