let count = 0;
let interval;

let number = document.getElementById("number");
let btn = document.getElementById("btn");

btn.onclick = function() {
    count++;

    if (count % 2 === 0) {
        // Even click: Start changing random numbers
        interval = setInterval(function() {
            number.innerHTML = Math.floor(Math.random() * 100);
        }, 200)
    
    } else {
        // Odd click: stop changing random numbers
        clearInterval(interval);
    }
};