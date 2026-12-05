
//Variable concept. 

//There are 3 types of Variable

//var - in var variable redeclaration and reinitialization occurs
//let - in let variable only reinitialization occurs
//const - in const variable there is no any redeclaration and reinitialization occurs


//First we will learn var variable

var city="Latur";   // declaration and initialization
console.log(city);

var city;   //declaration only


var city="Nashik"; //redeclaration and reassignment

city="Mumbai"; //reassignment only

console.log(city);



// Now, we will learn let variable concept terminlogy

//in let variable redeclaration not possible. Here user can do only initialization 

let studentname="Mahesh";  // declaration and initialization
console.log(studentname);


let studentname2; // let can be declared without initialization 

// let studentname="Rahul"; // not possible redeclaration as studentname variable name already used earlier

let studentname1="Sachin";  //only possible re-initialization / reassignment
console.log(studentname1);  




// Now we will learn const variable. Here there is no any redeclaration and reinitialization occurs


const weekdays=7;   // declaration and initialization
console.log(weekdays);


//const weekdays=5;  // not possible redeclaration

// weekdays=8;  // not possible reassignment 


const dayhours=24;  // declaration and initialization
console.log(dayhours);



