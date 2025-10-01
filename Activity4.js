// coding challenge 4

// Steven wants to build a very simple tip calculator for whenever he goes eating in a restaurant. 
// Help him create this calculator using your knowledge of the ternary operator!

// Tipping Rules
// If the bill value is between 50 and 300 (inclusive), tip 15%

// If the bill value is outside this range (less than 50 or more than 300), tip 20%
// let bills = [275, 40, 430];


 // task : Create variable 
let bills = [275, 40, 430];

for (let bill of bills) {
  // Calculate tip using ternary operator
  let tip = (bill >= 50 && bill <= 300) ? bill * 0.15 : bill * 0.20;

  // Calculate total tip
  let total = bill + tip;

  // Print result with Steven
  console.log(`The bill was ${bill}, the tip was ${tip}, and the total value ${total}`);
}
