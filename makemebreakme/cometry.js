var today = new Date();

var day = today.getDay();
var month = today.getMonth() + 1;
var year = today.getFullYear();
var weekend = today.getDay();

var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

var months = ["January", "Febuary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];

document.write("Today is: " + days[weekend] + "<br>");
document.write("Date: " + day + "<br>");
document.write("Month: " + months[today.getMonth()] + "<br>");
document.write("Year: " + year);