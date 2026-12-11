// Predict the output:
let student1 = { name: "Rahul", age: 25 };
let student2 = student1;

student2.name = "Amit";

console.log(student1.name);  // Output will be Amit because both variables refer to the same object, the name is updated for both.
console.log(student2.name);  // Output will be Amit because both variables refer to the same object, the name is updated for both.





