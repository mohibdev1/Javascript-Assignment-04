// Q1
var students = [];
// Q2
var students = new Array();

// Q3
var students = ["Ali","Ahmed","Abdullah","Hussain","Sarfaraz"]
console.log (students);

// Q4
var classes = [6,7,8,9,10,11,12]
console.log (classes);

// Q5
var flags = [true, false, true, false];
console.log (flags);

// Q6
var mixedarray = [11,12,true,false,"Ali ahmed"]
console.log(mixedarray);

// Q7
var qualifications = [ "SSC", "HSC", "BCS",  "BS", "BCOM", "MS", "M. Phil." , "PhD"]
document.write("<h2>Chp:14 to 16 Q7:</h2>")
document.write ("<h2>Qualifications:</h2>");
    document.write("1) " + qualifications[0] + "<br>");
    document.write("2) " + qualifications[1] + "<br>");
    document.write("3) " + qualifications[2] + "<br>");
    document.write("4) " + qualifications[3] + "<br>");
    document.write("5) " + qualifications[4] + "<br>");
    document.write("6) " + qualifications[5] + "<br>");
    document.write("7) " + qualifications[6] + "<br>");
    document.write("8) " + qualifications[7] + "<br><br>");
 
    // Q8
    var students = ["Ali","Abdullah","Sarfaraz"];
    var scores = [420,350,380];
    var totalmarks = 500;
     document.write("<h2>Chp:14 to 16 Q8:</h2>")
     document.write("Score of " + students[0] + " is " + scores[0] +
        ". Percentage: " + (scores[0] / totalmarks * 100) + "%<br>");

         document.write("Score of " + students[1] + " is " + scores[1] +
        ". Percentage: " + (scores[1] / totalmarks * 100) + "%<br>");

         document.write("Score of " + students[2] + " is " + scores[2] +
        ". Percentage: " + (scores[2] / totalmarks * 100) + "%<br><br>");
        
        // Q9
         // Initial array
    var colors = ["Red", "Green", "Blue"];
    document.write("<h2>Chp:14 to 16 Q9:</h2>")
    document.write("<b>Initial Colors:</b> " + colors + "<br><br>");

    // a) Add color to beginning
    var addBegin = prompt("Which color do you want to add at the beginning?");
    colors.unshift(addBegin);
    document.write("<b>After adding at beginning:</b> " + colors + "<br><br>");

    // b) Add color to end
    var addEnd = prompt("Which color do you want to add at the end?");
    colors.push(addEnd);
    document.write("<b>After adding at end:</b> " + colors + "<br><br>");

    // c) Add two more colors to beginning
    colors.unshift("Purple", "Orange");
    document.write("<b>After adding two colors at beginning:</b> " + colors + "<br><br>");

    // d) Delete first color
    colors.shift();
    document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

    // e) Delete last color
    colors.pop();
    document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

    // f) Add color at specific index
    var indexAdd = prompt("At which index do you want to add a color?");
    var colorName = prompt("Enter color name:");
    colors.splice(indexAdd, 0, colorName);
    document.write("<b>After adding color at index:</b> " + colors + "<br><br>");

    // g) Delete color(s) from specific index
    var indexDelete = prompt("At which index do you want to delete color(s)?");
    var deleteCount = prompt("How many colors do you want to delete?");
    colors.splice(indexDelete, deleteCount);
    document.write("<b>After deleting color(s):</b> " + colors + "<br><br>");

    // Q10
       var scores = [320, 230, 480, 120];

    // Display original array
    document.write("<h2>Chp:14 to 16 Q10:</h2>")
    document.write("Scores of Students: " + scores + "<br><br>");

    // Sort array in ascending order
    scores.sort(function(a, b) {
        return a - b;
    });

    // Display sorted array
    document.write("Ordered Scores of Students: " + scores );
    document.write("<br><br>");   

    // Q11
    var cities = ["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
    var selectedcities = cities.slice(2,4);
    document.write("<h2>Chp:14 to 16 Q11:</h2>")
    document.write("Cities list:<br>");
    document.write(cities.join(","));
    document.write("<br><br>");

document.write("Selected cities list:<br>");
document.write(selectedcities.join(","));
document.write("<br><br>");  

// Q12
var arr = ["This","is","my","cat"]; 
document.write("<h2>Chp:14 to 16 Q12:</h2>")
document.write("Array:<br>");
document.write(arr.join(","));
document.write("<br><br>");

var str = arr.join(" ");

document.write("String:<br>");
document.write(str);
document.write("<br><br>");  
  
// Q13
// New array (Queue)
var devices = [];

// Values store one by one
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

console.log("Devices:");
console.log(devices.join(","));

// Access values in FIFO order
console.log("\nOut:");
console.log(devices.shift());

console.log("Out:");
console.log(devices.shift());

console.log("Out:");
console.log(devices.shift());

console.log("Out:");
console.log(devices.shift());

// Q14
// New array (Stack)
var devices = [];

// Store values one by one
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

console.log("Devices:");
console.log(devices.join(","));

// Access values in LIFO order
console.log("\nOut:");
console.log(devices.pop());

console.log("Out:");
console.log(devices.pop());

console.log("Out:");
console.log(devices.pop());

console.log("Out:");
console.log(devices.pop());

// Q15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

    // Display dropdown using document.write
    document.write("<h2>Chp:14 to 16 Q15:</h2>")
    document.write("<select>");

    for (var i = 0; i < manufacturers.length; i++) {
        document.write("<option>" + manufacturers[i] + "</option>");
    }

    document.write("</select>");

