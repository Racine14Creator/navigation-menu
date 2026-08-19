var name = "Innocent";

console.log("The name is: ", name);

var a = 5;
var b = 4;
var sum = a + b;

console.log("This is the sum:", sum);

var input = document.getElementById("search");
var value = input.value;
var txt = document.getElementById("demo");

// Adding an event listener
input.addEventListener("keyup", function (event) {
  value = event.target.value;
  txt.innerHTML = "The value is: " + value;
  console.log(value);
});

const btn = document.getElementById("myBtn");

btn.addEventListener("click", function () {
  //   alert("Button was clicked!");

  //   txt.innerHTML = a + " + " + b + " = " + sum;

  document.querySelector(".list").style.display = "none";
});

const open = document.getElementById("open");
const close = document.getElementById("close");

let toggle = true;

function ToggleButtons(arg) {
  if (arg === true) {
    console.log("This function is running");

    document.getElementById("open").style.display = "block";
    document.getElementById("close").style.display = "none";
  } else {
    console.log("This function else is running...");
    document.getElementById("open").style.display = "none";
    document.getElementById("close").style.display = "block";
  }
}

ToggleButtons(true);

open.addEventListener("click", function () {
  toggle = false;
  ToggleButtons(false);
  document.querySelector(".list").style.display = "block";
});

close.addEventListener("click", function () {
  toggle = true;
  ToggleButtons(true);
  document.querySelector(".list").style.display = "none";
});
