/*1)Write a program to check if a number is positive, negative, or zero. 
let number=-9
//let number=prompt("Enter the number:")
if(number >0){
    console.log("Positive")
}
else if(number <0){
    console.log("Negative")
}
else{
    console.log("Zero")
}



//2)Take an integer and check whether it is even or odd. 

let num=9;
if(num%2===0){
    console.log("Even")
}
else{
    console.log("Odd")
}

//3)Given a number, check if it is divisible by 5, divisible by 3, or both. 

let num=25;
if(num%3==0 && num%5==0){
    console.log("Divisible by 3 and 5");
}
else if(num%3==0){
    console.log("Divisble by 3")
}
else{
    console.log("Divisible By 5")
}



//4)Write a program to find the largest of two numbers. 
let a=40;
let b=30;
if (a > b) {
    console.log(a + " is the largest number");
} else {
    console.log(b + " is the largest number");
}


//5)Take three numbers and print the greatest among them. 
let a=110;
let b=30;
let c=90;
if(a>b && a>c){
    console.log(a + " is the largest number");
}
else if(b>a && b>c){
    console.log(b + " is the largest number")
}
else{
    console.log(c +" is the largest number")
}

//6)Check whether a given number is a two-digit number, three-digit number, or something else.

let n=9000;
if(n>=10 && n<=99){
    console.log("Two digit Number")
}
else if(n>=100 && n<=999){
    console.log("Three Digit Number")
}
else{
    console.log("something else")
}


//7)Input a number and determine if it is a multiple of 10, a multiple of 5, or neither. 
let number = 25;

if (number % 10 == 0) {
    console.log(number + " is a multiple of 10");
}
else if (number % 5 == 0) {
    console.log(number + " is a multiple of 5");
}
else {
    console.log(number + " is neither a multiple of 10 nor 5");
}


//8)Given a temperature value, print: a.	 "Cold" if below 15 b.	 "Moderate" if between 15 and 30 c.	 "Hot" if above 30

let temp=12;
if(temp<15){
    console.log("The Weather is cold")
}
else if(temp>=15 && temp<30){
    console.log("The weather is moderate")
}
else{
    console.log("the Weather is hot")
}


//9)Take a character input and check whether it is a vowel or consonant. 
let ch='c';

if("aeiouAEIOU".includes(ch)){
    console.log("vowel")
}
else{
    console.log("consanant")
}



// 10)Input a string and check if it is "yes", "no", or something else. 

let s="no";
if(s==="yes"){
    console.log("Yes")
}
else if(s==="no"){
    console.log("No")
}
else{
    console.log("Something else")
}


//11)Write a program to check whether a given character is uppercase, lowercase, or not a letter
let s = "z";

if (s >= 'A' && s <= 'Z') {
    console.log("Uppercase");
}
else if (s >= 'a' && s <= 'z') {
    console.log("Lowercase");
}
else {
    console.log("Not a letter");
}

//12)	  Take a password string and check: a.	If it matches "admin123" → print "Access granted" b.	Else → print "Access denied" 
let password="admn123"
if(password==="admin123"){
    console.log("Acess Granted")
}
else{
    console.log("Acess Denied")
}




13)Input a day name (like "Monday") and print whether it is a weekday or weekend. 


let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Today is Monday");
        break;

    case "Tuesday":
        console.log("Today is Tuesday");
        break;

    case "Wednesday":
        console.log("Today is Wednesday");
        break;

    case "Thursday":
        console.log("Today is Thursday");
        break;

    case "Friday":
        console.log("Today is Friday");
        break;

    case "Saturday":
        console.log("Today is Saturday");
        break;

    case "Sunday":
        console.log("Today is Sunday");
        break;

    default:
        console.log("Invalid day");
}




//14) Given a string, check if its length is: 
a.	Less than 5 → "Short" 
b.	Between 5 and 10 → "Medium" 
c.	Greater than 10 → "Long" 

let a="sheemaSubhana";
if(a.length<5){
    console.log("short")
}
else if(a.length>=5 && a.length<10){
    console.log("Medium")
}
else{
    console.log("Long")
}*/


//15)	  Input a color name and print: a.	"Stop" for "red" b.	"Go" for "green" c.	"Wait" for "yellow" d.	"Invalid color" otherwise 
let color="yellow";
if (color==="red"){
    console.log("Stop")
}
else if(color==="green"){
    console.log("Go")
}
else if(color==="yellow"){
    console.log("Wait")
}
else{
    console.log("Invalid colour")
}