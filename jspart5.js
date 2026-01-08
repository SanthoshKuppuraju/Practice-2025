const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const error = document.getElementById("error");
const error1 = document.getElementById("error1");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (username.value === "") {
    error.innerText = "Please provide the username";
    error.style.color = "red";
  }

  if (email.value === "") {
    error1.innerText = "Please provide the email";
    error1.style.color = "red";
  }

  console.log("Form submitted successfully ");
});

// array od objects
let students = [
  { name: "Santhosh", mark: 80 },
  { name: "Yashu", mark: 90 },
  { name: "Mani", mark: 70 },
];

// map method

let studentsmark = students.map((student) => {
  return student.mark;
});

console.log(studentsmark);

let highmarks = students.filter((student) => {
  return student.mark > 75;
});

console.log(highmarks);

let totalmarks = students.reduce((total, student) => {
  return total + student.mark;
}, 0);

console.log(totalmarks);

console.log("Spread Operators ");

let arr1 = [1, 2, 3];

let b = [...arr1, 4, 5, 6];

let c = [7, 8, 9];

console.log(b);

let arr2 = [...b, ...c];

console.log(arr2);

let [x, y, ...arr3] = arr2;
console.log(x);
console.log(y);
console.log(arr3);

// Maps in javascript

let map = new Map();

map.set("name", "Santhosh");
map.set("age", 22);

console.log(map);

console.log(map.get("name"));

console.log(map.has("name"));

// map.delete("age");

console.log(map);

for (let [key, value] of map) {
  console.log(value);
}

// Sets in javascript

let set = new Set();

set.add(1);
set.add(2);
set.add(2);
set.add(3);

console.log(set);
let array3 = [...set, 4, 5, 5, 6, 8, 2, 1];

let single = new Set(array3);

console.log(single);

// arrow functions

let add = (a, b) => {
  return a + b;
};

let result = add(5, 5);

console.log(result);
