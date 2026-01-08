//Welcome to the part IV of js
// DOM Manipulation
console.log("Welcome to the part four of JS ");

document.getElementById("welcome").innerText =
  "Weolcome to the world of DOM Manipulation";

let selcetor1 = document.getElementsByClassName("classname");

let selcetor2 = document.getElementsByTagName("h2");

let sllector3 = document.querySelector(".query");

let sllector4 = document.querySelectorAll(".query");

// to intract with text now

document.getElementById("text").innerText = "Hello I'm Santhosh";

let box = document.getElementsByClassName("box");

// event listeners

let btn = document.getElementsByClassName("btn");

btn[0].addEventListener("click", function () {
  btn[0].classList.toggle("shade");

  box[0].style.backgroundColor = "lightblue";
});

// input field

let input = document.getElementById("inputfield");

input.addEventListener("input", function (event) {
  console.log(event.target.value);
});

// document.addEventListener("keydown", function (event) {
//   console.log("Down key has been pressed" + event.key);
// });

document.addEventListener("mouseover", function (event) {
  console.log("Mouse over event detected" + event.target);
});

//

document.getElementById("grandparent").addEventListener("click", function () {
  console.log("Grandparent Clicked");
});

document.getElementById("parent").addEventListener("click", function (event) {
  event.stopPropagation();
  console.log("Parent Clicked");
});
document.getElementById("child").addEventListener("click", function () {
  console.log("Child Clicked");
});
