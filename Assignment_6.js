let length = parseFloat(prompt("Enter the length of the rectangle : "));
let width = parseFloat(prompt("Enter the width of the rectangle : "));

let perimeter = 2 * (length + width);
let area = length * width;

console.log("Perimeter of the rectangle :", perimeter);
console.log("Area of the rectangle :", area);
console.log("Is perimeter greater than area ?", perimeter > area);