var choice = prompt("Welcome to Perimeter Calculator. \n Please enter your chioce \n1.Perimeter of Rectangle \n2.Perimeter of Triangle. \n3.Circumference of Circe. \n4. Perimeter of Parallerpgram");

if (choice == '1') {
    var l = prompt('Enter the Lenghth');
    var b = prompt('Enter the Breadth');
    var result = 2 * (number(l) + Number(b));
    alert('The perimeter is ' + result);
}

if (choice == '2') {
    var a = prompt('Enter the first side');
    var b = prompt('Enter the second side');
    var c = prompt('Enter the third side');
    var result = Number(a) + Number(b) + Number(c);
    alert('The Perimeter is ' + result);
}

if (choice == '3') {
    var r = prompt('Enter the Radius');
    var result = 2  * 3.14 * Number(r);
    alert('The Circumference is' + result);
}

if (choice == '4') {
    var a = prompt('Enter the first side');
    var b = prompt('Enter the second side');
    var result = Number(a) + Number(b);
    alert('The Perimeter is ' + result);
}