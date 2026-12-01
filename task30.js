const registeredStudentName = "Hamna";
const registeredStudentAge = 22;
const registeredCourseName = "JavaScript";
const courseFee = 10000;

let registrationStatus2 = "Pending";

// Update registration status

registrationStatus2 = "Approved";

// Calculate 10% discount

const discountPercentage = 10;
const discountAmount = courseFee * discountPercentage / 100;

const finalCourseFee = courseFee - discountAmount;

// Display information

console.log("COURSE REGISTRATION");

console.log("Student Name:", registeredStudentName);
console.log("Student Age:", registeredStudentAge);
console.log("Course Name:", registeredCourseName);
console.log("Registration Status:", registrationStatus2);

console.log("Course Fee:", courseFee);
console.log("Discount:", discountAmount);
console.log("Final Course Fee:", finalCourseFee);