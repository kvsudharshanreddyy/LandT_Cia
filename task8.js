//Task 8: Student Record System — Add & Find
let students = [
    { name: "Rahul", marks: 85 },
    { name: "Anjali", marks: 92 },
    { name: "Rohan", marks: 70 }
];

students.push({ name: "Sneha", marks: 95 });

let highest = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].marks > highest.marks) {
        highest = students[i];
    }
}

console.log("Highest Marks Student:");
console.log("Name:", highest.name);
console.log("Marks:", highest.marks);