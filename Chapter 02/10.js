const fruits = ["apple", "banana", "cherry", "date"];
const [first, ...others] = fruits;
console.log(first);   // "apple"
console.log(others);  // ["banana", "cherry", "date"]
