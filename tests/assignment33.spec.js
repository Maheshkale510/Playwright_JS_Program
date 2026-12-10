//The following program should calculate the average of three numbers. Identify and correct the mistake.
let a = 10;
let b = 20;
let c = 30;

let average = a + b + c / 3;

console.log(average);


// let average = (a + b + c) / 3;   //this is the corrected way so, output will be 20

/*The mistake is that JavaScript follows BODMAS / operator precedence.

In the incorrect code, division happens before addition:
- 30 / 3 = 10
- 10 + 20 + 10 = 40
In the corrected code, parentheses ensure that addition happens first:
- 10 + 20 + 30 = 60
- 60 / 3 = 20

*/