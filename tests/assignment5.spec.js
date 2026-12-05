// Declare three variables using var, let, and const inside an if block. Try accessing them inside the block, outside the block
// but inside the function, and in the global scope. Observe the output and errors.

function bank()
{
  

if(true)

{

let money1=1000;
var money2=2000;
const money3=3000;
var d=4000;

 console.log(money1);
 console.log(money2);
 console.log(money3);
 console.log(d);

 console.log("inside if block");


}

//console.log(money1);    //ReferenceError: money1 is not accessible outside the if block
console.log("inside function but outside if block");

}

bank();
//console.log(money1);
//console.log(money2);  
//console.log(money3);
//console.log(d);




