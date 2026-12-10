// Declare a variable called marks and assign a student's examination marks between 0 and 100. Write a program to calculate the student's grade based on the following conditions:
// - 90–100: Grade A
// - 75–89: Grade B
// - 60–74: Grade C
// - 0–59: Fail
// - Any other value: Invalid marks

let marks=7;
if (marks>=90 && marks<=100)
{
console.log("Grade A");
}
else if (marks>=75 && marks<=89)    
{
console.log("Grade B");
}
else if (marks>=60 && marks<=74)    
{
console.log("Grade C");
}
else if (marks>=0 && marks<=59)    
{
console.log("Fail in exam");
}
else
{       
console.log("other value then invalid marks");
}


