let mathScore = parseFloat(prompt("Enter your Math score : "));
let scienceScore = parseFloat(prompt("Enter your Science score : "));

let isEligibleForScholarship = (mathScore >= 90 && scienceScore >= 85);
console.log("Scholarship Eligibility :",isEligibleForScholarship);