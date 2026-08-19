//      =========== Assignment PDF 17 to 20 ===========

//      --------- QUESTION NO 1 ---------

var arr = [[]];

//      --------- QUESTION NO 2 ---------

var arr = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
document.write(arr[0][0], arr[0][1], arr[0][2], arr[0][3] + "<br>");
document.write(arr[1][0], arr[1][1], arr[1][2], arr[1][3] + "<br>");
document.write(arr[2][0], arr[2][1], arr[2][2], arr[2][3]);

//      --------- QUESTION NO 3 ---------

for (let index = 1; index <= 10; index++) {
    document.write(index + "<br>");    
}

//      --------- QUESTION NO 4 ---------

var table = +prompt("Enter a number to show its multiplication table");
var length =  +prompt("Enter length multiplication table");

document.write("Multiplication table of " + table + "<br>");
document.write("Length " + length + "<br>");

for (let index = 1; index <= length; index++) {
    document.write(table + " x " + index + " = " + table*index + "<br>");    
}

//      --------- QUESTION NO 5 ---------

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let index = 0; index < fruits.length; index++) {
    document.write(fruits[index] + "<br>");
}

document.write("<br><br>")

for (let index = 0; index < fruits.length; index++) {
    document.write("Element at index " + index + " is " + fruits[index] + "<br>");    
}


//      --------- QUESTION NO 6 ---------

// A)

document.write("Counting: ");    

for (let index = 1; index <= 15; index++) {
    document.write(index + ", ");    
}

// B)

document.write("<br><br> Reverse Counting: ");

for (let index = 15; index >= 1; index--) {
    document.write(index + ", ");    
}

// C)

document.write("<br><br> Even Numbers: ");

for (let index = 0; index <= 20; index++) {
    if(index % 2 === 0){
        document.write(index + ", ");
    }    
}


// D)

document.write("<br><br> Odd Numbers: ");

for (let index = 0; index <= 20; index++) {
    if (index % 2 !== 0) {
        document.write(index + ", ");
    }    
}

// E)

document.write("<br><br> Even Numbers: ");

for (let index = 1; index <= 20; index++) {
    if(index % 2 === 0){
        document.write(index + "k, ");
    }    
}


//      --------- QUESTION NO 7 ---------

var items = ["cake", "apple pie", "cookie", "chips", "patties"];

var userWant = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

var found = false;
var numElement = items.length;

for (let i = 0; i < numElement; i++) {
    if (userWant === items[i]) {
        found = true;
        document.write(items[i] + " is available at index " + i );
        break;
    }    
}

if (found === false) {
    document.write("We are sorry. " + userWant + " is not available in our bakery");
}


//      --------- QUESTION NO 8 ---------

var A = [24, 53, 78, 91, 12];

document.write("Array items: ");

for (let i = 0; i < A.length; i++) {
    document.write(A[i] + ", ");
}

document.write("<br><br> Array items: ");

var largest = A[0];

for (let i = 0; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}

document.write(largest);


//      --------- QUESTION NO 9 ---------

var A = [24, 53, 78, 91, 12];
document.write("Array items: ");

for (let i = 0; i < A.length; i++) {
    document.write(A[i] + ", ");
}

document.write("<br><br> The smallest number is: ");

var smallest = A[0];

for (let i = 1; i < A.length; i++) {
    if(A[i] < smallest){
        smallest = A[i];
    }
}
document.write(smallest);


//      --------- QUESTION NO 10 ---------
for (let i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}
