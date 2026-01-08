console.log("Hello welcome to JS part II");
// Array and its methods

let fruits = ["Banana", "Orange", "Papaya", "Grapes "];

console.log(fruits);

let sample = [20, "Santhosh "];

console.log(sample);

console.log(sample.length);

let firstFruit = fruits[1];
console.log(firstFruit);

// 1.Push() to add the item at end of the array

fruits.push("Apple");

console.log(fruits);

// 2. pop() to remove  the item in the last of the array

fruits.pop();

console.log(fruits);

// 3. shift() to remove the first item of the array

fruits.shift();
console.log(fruits);

// 4. unshift() to add the item in the beggining of the array

fruits.unshift("Mango");
console.log(fruits);

// 5. indexOf () it is used to find the index value of the item on the array

let position = fruits.indexOf("Orange");
console.log(position);

// 6. includes() to check whether the item was inside the array or not

let check = fruits.includes("Mango");
console.log(check);

// 7. splice() to add or remove the paticular portion

// to remove
fruits.splice(0, 1);
console.log(fruits);

// add

fruits.splice(0, 1, "Santhosh");

console.log(fruits);

//8. sclice()

let mark = [1, 2, 3];

let final = mark.slice(1, 2);
console.log(final);

// 9. filter
let numbers = [1, 2, 3, 5, 10];

let big = numbers.filter((n) => n > 5);

console.log(big);

// 10. map ()

let multiple = numbers.map((n) => n + 2);

console.log(multiple);

// 11. for each ()

numbers.forEach((f) => console.log(f));

// 12. concat

let addtionalnumbers = [20, 30];

let added = numbers.concat(addtionalnumbers);

console.log(added);

// METHODS IN STRING

let name = " Santhosh ";

console.log(name.length);

console.log(name[7]);

console.log(`Hello ${name}`);

console.log('He said "Hello"');

console.log(name.toUpperCase());

console.log(name.toLowerCase());

console.log(name.includes("s"));

console.log(name.trim());

console.log(name.slice(0, 9));

console.log(name.replace("Santhosh", "Sanju"));

console.log(name.replaceAll("a", "i"));

console.log(name.split("s"));

console.log("objects in Javascript ");

let car = {
  brand: "BMW",
  color: "Black",
};

console.log(car);

console.log(car.brand);

car.model = "T6";

console.log(car);

delete car.brand;

console.log(car);

let person = {
  name: "Santhosh",
  address: {
    city: "Salem",
    pincode: 636001,
  },
};

console.log(person.address.pincode);

let profile = {
  name: "Santhosh",
  skills: ["HTML", "CSS", "JS"],
};

console.log(profile["skills"][0]); // Also returns "HTML"

// Objects

let user = { name: "Santhosh", age: 21 };

console.log(Object.keys(user));
// ["name", "age"]

console.log(Object.values(user));

console.log(Object.entries(user));

console.log(Object.freeze(user));

user.age = 22;

console.log(user);

let school = { school: "Vari" };

let collage = { collage: "SNMV" };

let details = Object.assign({}, school, collage);

console.log(details);

console.log(collage.hasOwnProperty("collage"));

// math concept

let d = new Date();

console.log(d);

console.log(d.getFullYear());

console.log(d.getDay());
