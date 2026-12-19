// Assignment 34

/* An employee receives a monthly basic salary of ₹35,000.
- HRA = 20% of basic salary
- DA = 10% of basic salary
- Bonus = ₹5,000
  Write a program to calculate the gross salary.

*/


let basicsalary= 35000;

let HRA= basicsalary*20/100;

console.log("HRA for basic salary 35000 amount is ₹: " + HRA)

let DA= basicsalary*10/100;

console.log("DA for basic salary 35000 amount is ₹: " + DA)

let Bonus= 5000;

let grosssalary= basicsalary + HRA + DA + Bonus;

console.log("gross salary for above mentioned parameter is ₹:" +  grosssalary);