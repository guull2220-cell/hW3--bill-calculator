
// HW03 - Bill Calculator
// This program splits a restaurant bill between friends.

const billText = "125";
const friendsCount = 4;
const tipPercent = 10;
const wallet = 50;

// Convert bill text into a number
const bill = Number(billText);

// Calculate the tip
const tip = bill * tipPercent / 100;

// Calculate the total bill with tip
const totalBill = bill + tip;

// Calculate each friend's share
const share = totalBill / friendsCount;

// Calculate the remainder
const remainder = totalBill % friendsCount;

// Check if the number of friends is even or odd
const isEven = friendsCount % 2 === 0;

console.log("Original bill:", bill);
console.log("Tip:", tip);
console.log("Total bill with tip:", totalBill);
console.log("Each friend pays:", share);
console.log("Remainder:", remainder);

// Print whether the number of friends is even or odd
console.log("Is the number of friends even?", isEven);

// Check two conditions using &&
const canPay = wallet >= share && bill > 0;

console.log("Can the friend pay?", canPay);

// Check two conditions using ||
const needsAttention = friendsCount === 0 || bill <= 0;

console.log("Needs attention:", needsAttention);

// Test Number("ten")
const invalidNumber = Number("ten");

console.log("Number('ten'):", invalidNumber);

// Number("ten") returns NaN because "ten" is not a numeric string.
