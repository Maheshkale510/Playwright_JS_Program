// Declare three variables using var, let, and const inside a function. Try accessing them inside the function, inside an if block
// within the function, and outside the function. Observe the output and errors.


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


   

if(true)

{

 console.log(money1);
 console.log(money2);
 console.log(money3);
 console.log(d);
 console.log("inside if block");


}

 console.log(money1);
 console.log(money2);
 console.log(money3);
 console.log(d);

}

bank();
//console.log(money1);  //ReferenceError: money1 is not accessible outside the function





