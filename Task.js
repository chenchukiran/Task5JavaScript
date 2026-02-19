// // Team A
// alert()
// // Task1
// // Team A
// let teamA = [
//   { name: "John", role: "Developer" },
//   { name: "Arun", role: "Tester" }
// ];

// // Team B
// let teamB = [
//   { name: "Naveen", role: "Designer" },
//   { name: "David", role: "Manager" }
// ];

// // 1️ Merge both teams using spread operator
//  let mergedTeam = [...teamA, ...teamB];

//  // 2️ Add one new employee manually
//    mergedTeam.push({ name: "Priya", role: "HR" });

//  // 3️ Clone the final array into backupTeam
//    let backupTeam = [...mergedTeam];

//  // 4️ Remove last employee
//     mergedTeam.pop();

//  // 5️ Add new employee at first position
//    mergedTeam.unshift({ name: "Rahul", role: "Team Lead" });

//  console.log("Merged Team:", mergedTeam);
//  console.log("Backup Team:", backupTeam);


//   console.clear();
//  //Task2

//  let emp1 = { name: "John", salary: 30000 };
// let emp2 = { name: "John", salary: 45000 };

// // 1️ Merge both objects
// let mergedEmp = { ...emp1, ...emp2 }; 
// // emp2 salary overrides emp1 salary

// // 2️ Update salary to 50000
// mergedEmp.salary = 50000;

// // 3️ Clone into new object
// let clonedEmp = { ...mergedEmp };

// // 4️ Destructure name and salary
// let { name, salary } = clonedEmp;

// console.log(`${name} earns ${salary}`);

// console.clear();

// // Task3

// let cart = ["Laptop", "Phone", "Tablet", "Watch"];

// // 1️ Remove last product
// cart.pop();

// // 2️ Add two products at end
// cart.push("Headphones", "Speaker");

// // 3️ Add one product at beginning
// cart.unshift("Camera Bag");

// // 4️ Remove first product
// cart.shift();

// // 5️ Replace "Tablet" with "Camera" using splice
// let tabletIndex = cart.indexOf("Tablet");
// if (tabletIndex !== -1) {
//   cart.splice(tabletIndex, 1, "Camera");
// }

// // 6️ Check if "Phone" exists
// let phoneExists = cart.includes("Phone");

// // 7️ Find index of "Watch"
// let watchIndex = cart.indexOf("Watch");


// console.log("Updated Cart:", cart);
// console.log("Is Phone in cart?", phoneExists);
// console.log("Index of Watch:", watchIndex);

// console.clear()

// // Task4

// let marks = [78, 90, 66, 84, 99, 45];

// // 1️ Sort marks (ascending order using compare function)
// marks.sort((a, b) => a - b);

// // 2️ Reverse sorted marks (to get descending order)
// marks.reverse();

// // 3️ Slice top 3 marks
// let topThree = marks.slice(0, 3);

// // 4️ Find index of 84
// let indexOf84 = marks.indexOf(84);

// // 5️ Replace 45 with 50 using splice
// let indexOf45 = marks.indexOf(45);
// if (indexOf45 !== -1) {
//   marks.splice(indexOf45, 1, 50);
// }
// console.log("Sorted (Descending):", marks);

// console.log("Top 3 Marks:", topThree);
// console.log("Index of 84:", indexOf84);

// console.clear();

// // Task5

// let company = [
//   "Stackly",
//   ["Frontend", ["HTML", "CSS", ["JavaScript"]]]
// ];

// // 1️ Extract "JavaScript" normally
// let jsNormal = company[1][1][2][0];

// // 2️ Extract using destructuring
// let [
//   companyName,
//   [department, [html, css, [jsDestructure]]]
// ] = company;

// // 3️ Flatten entire array
// let flatArray = company.flat(Infinity);

// // 4️ Replace "CSS" with "Tailwind"
// company[1][1][1] = "Tailwind";

// console.log("JavaScript (Normal):", jsNormal);
// console.log("JavaScript (Destructuring):", jsDestructure);
// console.log("Flattened Array:", flatArray);
// console.log("Updated Company:", company);

// console.clear();

// // Task6

// function attendance(day, ...students) {
//   // 1️ Print day
//   console.log("Day:", day);

//   // 2️ Print total students count
//   console.log("Total Students:", students.length);

//   // 3️ Print first student
//   console.log("First Student:", students[0]);

//   // 4️ Print last student
//   console.log("Last Student:", students[students.length - 1]);

//   // 5️ Return all students array
//   return students;
// }

// // Function Call
// let allStudents = attendance("Monday", "John", "Arun", "David", "Naveen");

// console.log("All Students:::>", allStudents);

// console.clear();

// // Task7

// let stock = [10, 20, 30, 40, 50];

// // 1️ Fill last two values with 0
// stock.fill(0, stock.length - 2);

// // 2️ Add 60 and 70 at end
// stock.push(60, 70);

// // 3️ Remove first value
// stock.shift();

// // 4️ Find if 30 exists
// let exists30 = stock.includes(30);

// // 5️ Get last index of 20
// let lastIndex20 = stock.lastIndexOf(20);

// // 6️ Reverse the stock
// stock.reverse();

// console.log("Updated Stock:", stock);
// console.log("Does 30 exist?", exists30);
// console.log("Last index of 20:", lastIndex20);
// console.clear();

// // Task8

// let user = {
//   name1: "Naveen",
//   role: "Developer",
//   skills: ["HTML", "CSS", "JavaScript"]
// };

// // 1️ Destructure name and role
// let { name1, role } = user;

// // 2️ Add one new skill using spread
// user.skills = [...user.skills, "React"];

// // 3️ Clone entire user object
// let clonedUser = { ...user };

// // 4️ Merge with new object { experience: "2 Years" }
// let updatedUser = { ...clonedUser, experience: "2 Years" };

// // 5️ Print skills length
// console.log("Name:", name1);
// console.log("Role:", role);
// console.log("Skills:", updatedUser.skills);
// console.log("Skills Count:", updatedUser.skills.length);
// console.log("Updated User:", updatedUser);
// console.clear();

// // Task9
// let sales = [12000, 45000, 22000, 8000, 15000];

// // 1️ Sort ascending
// let ascendingSales = [...sales].sort((a, b) => a - b);

// // 2️ Sort descending
// let descendingSales = [...sales].sort((a, b) => b - a);

// // 3️ Slice middle 3 sales
// // Assuming "middle" means excluding first and last after ascending sort
// let middleThree = ascendingSales.slice(1, 4);

// // 4️ Replace lowest sale with 10000
// let lowestIndex = sales.indexOf(Math.min(...sales));
// if (lowestIndex !== -1) {
//   sales[lowestIndex] = 10000;
// }

// // 5️ Check if 50000 exists
// let exists50000 = sales.includes(50000);


// console.log("Ascending Sales:", ascendingSales);
// console.log("Descending Sales:", descendingSales);
// console.log("Middle 3 Sales:", middleThree);
// console.log("Updated Sales:", sales);
// console.log("Does 50000 exist?", exists50000);

// console.clear();

// // Task 10

// let rawData = [1, 2, null, 4, undefined, 6, [7, 8], { a: 10 }];

// // 1️ Print last element using length
// console.log("Last Element:", rawData[rawData.length - 1]);

// // 2️ Flatten array (deep flatten only for arrays)
// let flattenedData = rawData.flat(Infinity);

// // 3️ Remove last element
// flattenedData.pop();

// // 4️ Add 100 at end
// flattenedData.push(100);

// // 5️ Clone cleaned array
// let cleanedClone = [...flattenedData];


// console.log("Flattened & Updated Data:", flattenedData);
// console.log("Cloned Cleaned Array:", cleanedClone);







