// Assignment Number - 43

/* "An ATM should allow withdrawal only when:

- Account is active.
- PIN is correct.
- Balance is sufficient.
Example:
let accountActive = true;
let pinCorrect = true;
let balance = 10000;
let withdrawalAmount = 5000;


Expected output: Transaction successful

Hint: Combine multiple conditions using &&."

*/


let accountActive= true;
let pincorrect = true;
let balance = 30000;
let withdrawlAmount = 20000;

if(accountActive==true && pincorrect==true && balance>=withdrawlAmount)
{

console.log("Transaction Successful");

}

else
{

 console.log("Tranaction Failed");   
}    