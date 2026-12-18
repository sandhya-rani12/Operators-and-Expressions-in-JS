let totalAmount = parseFloat(prompt("Enter the total amount :"));

if(totalAmount > 100){
    totalAmount -= totalAmount * 0.1; // Apply 10% discount
}

console.log("Discounted Total Amount :", totalAmount);