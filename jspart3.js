console.log("Welcome to the part three of JS ");

// Function in JS
function click(a) {
  console.log(`Hello iI'm ${a} function`);
}

click("Good");

function multiply() {
  a = 1;
  b = 6;

  return a * b;
}

let result = multiply();

console.log(result);

function addition(a, b, c = 5) {
  let add = a + b + c;
  console.log(add);
}

addition(2, 3);

let substraction = function () {
  console.log(a - b);
};

substraction(2, 8);

// arrow function

let sum = (a, b) => a * b;

console.log(sum(4, 4));

let maths = (a, b) => {
  let i = a + b;

  console.log(i);
};

maths(4, 2);

// call back function

function callMe() {
  console.log("hello i'm a call back function ");
}

function callBack() {
  callBack();
}

callMe(callBack);

function printgreet(name) {
  console.log("Hello" + name);
}

function process(callBack) {
  callBack(" Santhosh");
}

process(printgreet);

function outer() {
  let name = "Santhosh";

  function inner() {
    console.log(name);
  }

  inner();
}

outer();

function run(callback) {
  callback();
}

run(() => {
  console.log("runing ");
});

function outerFunction() {
  return function inner() {
    console.log("Hi i'm a inner function ");
  };
}

let fun = outerFunction();

fun();

// this key word

console.log(this);

function test() {
  console.log(this);
}

test();

let details = {
  name: "Santhosh ",
  info() {
    console.log(this.name);
  },
};

details.info();

setTimeout(() => {
  console.log("I was coming after 3 sec ");
}, 3000);

let timer = setTimeout(() => {
  console.log("I was coming after 3 sec ");
}, 3000);

clearTimeout(timer);

// setInterval(() => {
//   console.log("Im keep on printing");
// }, 1000);

let count = 0;

let timings = setInterval(() => {
  count++;

  console.log(count);

  if (count === 5) {
    clearInterval(timings);
  }
}, 1000);

function welcome(name) {
  console.log("Welcome" + " " + name);
}

setTimeout(welcome, 5000, "Santhosh");

//    Promise

// let promise = new Promise((resolve, reject) => {
//   let success = false;

//   if (success) {
//     resolve("Task completed");
//   } else {
//     reject("Task failed");
//   }
// });

// promise
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error));

let promise = new Promise((resolve, reject) => {
  let output = true;

  if (output) {
    resolve("Successfuly fetched ");
  } else {
    reject("Sorry fo the inconvinience");
  }
});

promise
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

////////////////////////////////////////////
// await and asying

async function test() {
  return "hello I'm async ";
}

test().then(console.log);

async function loadData() {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts/1");

  if (!res.ok) {
    console.log("Failed:", res.status);
    return;
  }

  let data = await res.json();
  console.log(data);
}

loadData();

fetch("https://api.github.com/users/octocat")
  .then((response) => response.json())
  .then((data) => console.log(data));

// jason

let json = '{"name": "Santhosh", "age": 21}';

let obj = JSON.parse(json);

// JSON .pharse() is used to convert JSON string to object

console.log(obj); // Santhosh

let user = { name: "Santhosh", age: 21 };

let jsonstring = JSON.stringify(user);

// JSON.stringigy( is used to convert the object in to json string )

console.log(jsonstring);
