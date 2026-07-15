// Total Questions: 30
// Section 1 – Objects (1–5)

// Q1.
// JavaScript Object kya hota hai? Real-world example ke sath explain karein.

// Q2.
// Dot notation aur Bracket notation me kya difference hai?

// dot notation dosent allow special charecters / variable
// object notation allow special charecters / variable

// const user = {

// name: "Hasan",

// age: 22

// };

// console.log(user.name);
// console.log(user["name"]);

// Dono tarikon se name access karke dikhayein.

// Q3.
// Niche diye object ka output batayein.

// const student = {

// name: "Ali",

// age: 20

// };

// student.city = "Karachi";

// delete student.age;

// console.log(student);

// {name: 'Ali', city: 'Karachi'}

// Q4.
// Object.keys(), Object.values(), aur Object.entries() kya return karte hain?

// Example ke sath explain karein.

// Object.keys return name / Object.values return values of object / object.entries return full array

// Q5.
// Ek function likhein jo object ke andar total properties count kare.

// Expected:

// function countProperties(properties) {

// return Object.keys(properties).length;

// }

// console.log(countProperties({

// name:"Ali",

// age:20,

// city:"Lahore"

// }));

// // Output

// 3

// Section 2 – Arrays (6–10)

// Q6.
// Array aur Object me kya difference hai?

// Array ordered collection hota hai aur index se access hota hai.
// Object key-value pairs store karta hai aur key se access hota hai.

// Q7.
// Output predict karein.

// const arr = [10,20,30];

// arr.push(40);

// arr.pop();

// console.log(arr);

// [10,20,30]

// Q8.
// Array ke first aur last element ko print karne ke 2 methods likhein.

// const arr = [10,20,30,40];

// console.log(arr[0]);
// console.log(arr[arr.length - 1]);

// Q9.
// Ek function likhein jo array ka sum return kare.

// function sum(arr){

// return arr.reduce((total,current)=> total + current,0);

// }

// console.log(sum([10,20,30]));

// Output

// 60

// Q10.
// Ek array me duplicate values remove karein.

// const arr = [1,2,2,3,4,4,5];

// const unique = [...new Set(arr)];

// console.log(unique);

// Output

// [1,2,3,4,5]

// Section 3 Destructuring (11–14)

// Q11.
// Destructuring kya hoti hai?

// Array aur Object dono ki syntax likhein.

// Destructuring object ya array ki values ko alag variables me store karne ka easy tareeqa hai.

// Array

// const colors = ["red","blue","green"];

// const [a,b,c] = colors;

// Object

// const user = {

// name:"Ali",

// age:20

// };

// const {name,age} = user;

// Q12.
// Output predict karein.

// const colors = ["red","blue","green"];

// const [a,b,c] = colors;

// console.log(b);

// blue

// Q13.
// Output batayein.

// const user = {

// name:"Hasan",

// age:22

// };

// const {name, age} = user;

// console.log(age);

// 22

// Q14.
// Nested Object destructuring karein.

// const user = {

// name:"Ali",

// address:{

// city:"Karachi"

// }

// };

// const {address:{city}} = user;

// console.log(city);

// Karachi

// Section 4 – Shallow Copy & Deep Copy (15–18)

// Q15.
// Shallow Copy aur Deep Copy me kya difference hai?

// Shallow Copy sirf first level copy karti hai.
// Nested objects same reference share karte hain.

// Deep Copy sab nested objects ki bhi new copy banati hai.

// Q16.
// Output predict karein.

// const user1 = {

// name:"Ali",

// address:{

// city:"Karachi"

// }

// };

// const user2 = user1;

// user2.address.city = "Lahore";

// console.log(user1.address.city);

// Lahore

// Q17.
// Spread operator se object copy karne par nested object me kya issue hota hai?

// Explain karein.

// Spread operator sirf first level copy karta hai.
// Nested object ki reference copy hoti hai.
// Agar nested value change karein to original object bhi change ho jata hai.

// Q18.
// JavaScript me Deep Copy banane ke 3 methods likhein.

// 1. structuredClone()

// 2. JSON.parse(JSON.stringify(object))

// 3. _.cloneDeep(object) (Lodash)

// Section 5 – Rest & Spread Operator (19–22)

// Q19.
// Rest Operator aur Spread Operator me kya difference hai?

// rest Operator remaining Values return krta and Spread Operator sare values spread krta ha

// Q20.
// Output predict karein.

// const arr = [10,20,30];

// const newArr = [...arr,40];

// console.log(newArr);

// [10,20,30,40]

// Q21.
// Output batayein.

// function total(...numbers){

// console.log(numbers);

// }

// total(10,20,30,40);

// [10,20,30,40]

// Q22.
// 2 Objects ko merge karein.

// const obj1 = {

// name:"Ali"

// };

// const obj2 = {

// age:20

// };

// const mergedObj = {

// ...obj1,

// ...obj2

// };

// console.log(mergedObj);

// Output

// {

// name:"Ali",

// age:20

// }

// Section 6 – Array Higher Order Methods (23–26)

// Q23.
// map() aur forEach() me kya difference hai?

// map() new array return karta hai.
// forEach() kuch return nahi karta, sirf loop chalata hai.

// Q24.
// filter() ka use karke sirf even numbers return karein.

// let num = [1,2,3,4,5,6]

// let evenNum = num.filter(num => num % 2 == 0);

// console.log(evenNum);

// Expected

// [2,4,6]

// Q25.
// reduce() ka use karke array ka total sum nikalein.

// let num = [10,20,30]

// const sum = num.reduce((totalVal,currentNum) => totalVal + currentNum ,0 );

// console.log(sum);

// Expected

// 60

// Q26.
// find() aur filter() me kya difference hai?

// find() sirf pehla matching element return karta hai.
// filter() saare matching elements array me return karta hai.

// Section 7 – call(), apply(), bind() (27–29)

// Q27.
// call(), apply(), aur bind() me difference explain karein.

// call() ke ander values direct de skte ha
// apply() ke ander value array me dene hote ha
// bind() function return karta hai, baad me call karte hain.

// Q28.
// Output predict karein.

// const user = {

// name:"Hasan"

// };

// function greet(city){

// console.log(this.name, city);

// }

// greet.call(user,"Karachi");

// Hasan Karachi

// Q29.
// Output batayein.

// const user = {

// name:"Ali"

// };

// function sayHello(country){

// console.log(this.name, country);

// }

// const result = sayHello.bind(user);

// result("Pakistan");

// Ali Pakistan

// Final Mixed Question (30)

// Q30.
// Niche diye code ka exact output likhein aur har line explain karein.

// const user = {

// name: "Hasan",

// skills: ["HTML", "CSS"]

// };

// const copy = {

// ...user

// };

// copy.skills.push("JavaScript");

// console.log(user.skills);

// console.log(copy.skills);

// Output

// ["HTML","CSS","JavaScript"]

// ["HTML","CSS","JavaScript"]

// Is code me Shallow Copy hui hai ya Deep Copy?

// Shallow Copy

// Is problem ko Deep Copy se kaise solve karenge?

// const copy = structuredClone(user);

// ya

// const copy = JSON.parse(JSON.stringify(user));

// Agar structuredClone() use karein to output me kya farq padega?

// console.log(user.skills);

// ["HTML","CSS"]

// console.log(copy.skills);

// ["HTML","CSS","JavaScript"]
