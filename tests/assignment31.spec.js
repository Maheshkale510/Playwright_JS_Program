// Assignment31.spec.js

/* A shopkeeper has 47 chocolates and wants to distribute them equally among 6 children.

  Write a program to calculate:
- How many chocolates will each child receive?
- How many chocolates will remain?

*/


let chocolates=47;
let children=6;


let eachchild= Math.floor(chocolates/children)

console.log("chocolate received to each child: " + eachchild);

let remaining= chocolates%children

console.log("chocolate remaining count: " + remaining);





