var button = document.getElementById("changeBtn");
var colorCode = document.getElementById("colorCode");

button.onclick = function() {
   
    // Generate random numbers
    var red = Math.floor(Math.random() * 256);
    var green = Math.floor(Math.random() * 256);
    var blue = Math.floor(Math.random() * 256);

    // Create RGB color
    var randomColor = "rgb(" + red + ", " + green +", " + blue + ")";

    // Change background color
    document.body.style.backgroundColor = randomColor;

    // Display the color code
    
};