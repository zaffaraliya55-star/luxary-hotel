var name = prompt("Enter your name");

alert("Welcome " + name + " to our Hotel!");
var age = +prompt("Enter your age");

if (age >= 18) {
    alert("You can book a room.");
} else {
    alert("Please visit with an adult.");
}
var room = prompt("Choose Room: Standard so enter 1  or  if expensive so enter 2");
 if(room ==="1"){
    alert("price is 5000" );
 }
 else if(room ==="2"){
    alert("price is 9000")
 }
 else{
    alert("room not avaiable")
 }
var bill = +prompt("Enter your bill amount");

if (bill >= 10000) {
    alert("Congratulations! You got 10% Discount.");
}
else {
    alert("No Discount.");
}
var facilities = ["Free WiFi", "Swimming Pool", "Restaurant", "Parking"];
alert(facilities)
 
var feedback = prompt("Rate our hotel (Good / Bad)");

if (feedback == "Good") {
    alert("Thank you for your feedback!");
}
else {
    alert("We will improve our service.");
}