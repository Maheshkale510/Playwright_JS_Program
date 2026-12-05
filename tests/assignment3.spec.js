// Declare three global variables using var, let, and const. Try accessing all three variables globally, inside a function,
// and inside an if block. Observe the output and errors.

//declaring global variable 

let a=10;
var b=20;
const c=30;

console.log(a);
console.log(b);
console.log(c);


function bank()
{

    let money1=1000;
    var money2=2000;
    const money3=3000;
    var d=4000;

    console.log(money1);
    console.log(money2);
    console.log(money3);
    console.log(d);
    console.log("inside function");


    console.log(a);
    console.log(b);
    console.log(c);

    console.log("declared global variable inside function");
    

if(true)

{

 let salary1=5000;
 var salary2=6000;
 const salary3=7000;
 var gender="Male";
 

 console.log(salary1);
 console.log(salary2);
 console.log(salary3);
 console.log(gender);
 console.log("declared if block variable inside if block");

 console.log(a);
 console.log(b);
 console.log(c);
 console.log(money1);
 


}

console.log(d);

}


bank();
//console.log(salary1);  //ReferenceError: salary1 is not accessible outside the if block


