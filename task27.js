const productName = "Laptop";
const productPrice = 100000;
const quantity = 2;
const discount = 5000;

const subtotal = productPrice * quantity;
const finalTotal = subtotal - discount;

console.log("Shopping Bill");
console.log("Product:", productName);
console.log("Price:", productPrice);
console.log("Quantity:", quantity);
console.log("Discount:", discount);
console.log("Final Total:", finalTotal);