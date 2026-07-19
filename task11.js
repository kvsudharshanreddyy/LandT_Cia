//Task 11: Student Record System — Calculate a Derived Value
function checkResult(name, marks) {
    if (marks >= 40) {
        return name + " is Pass";
    } else {
        return name + " is Fail";
    }
}

console.log(checkResult("Rahul", 75));
console.log(checkResult("Rohan", 35));