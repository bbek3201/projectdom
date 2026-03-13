const input = document.getElementById("input");
const clear = document.getElementById("clear");
const AC = document.getElementById("AC");
const percentage = document.getElementById("percentage");
const divide = document.getElementById("divide");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const multiply = document.getElementById("multiply");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const minus1 = document.getElementById("minus1");
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const zero = document.getElementById("zero");
const dot = document.getElementById("dot");
const equal = document.getElementById("equal");
seven.addEventListener("click", () => {
  input.value += "7";
});
eight.addEventListener("click", () => {
  input.value += "8";
});
nine.addEventListener("click", () => {
  input.value += "9";
});
four.addEventListener("click", () => {
  input.value += "4";
});
five.addEventListener("click", () => {
  input.value += "5";
});
six.addEventListener("click", () => {
  input.value += "6";
});
one.addEventListener("click", () => {
  input.value += "1";
});
two.addEventListener("click", () => {
  input.value += "2";
});
three.addEventListener("click", () => {
  input.value += "3";
});
zero.addEventListener("click", () => {
  input.value += "0";
});
plus.addEventListener("click", () => {
  input.value += "+";
});
minus1.addEventListener("click", () => {
  input.value += "-";
});
multiply.addEventListener("click", () => {
  input.value += "*";
});
divide.addEventListener("click", () => {
  input.value += "/";
});
minus.addEventListener("click", () => {
  input.value += "-";
});

dot.addEventListener("click", () => {
  input.value += ".";
});
percentage.addEventListener("click", () => {
  input.value += "%";
});
AC.addEventListener("click", () => {
  input.value = "";
});
clear.addEventListener("click", () => {
  input.value = input.value.slice(0, -1);
});
equal.addEventListener("click", () => {
  input.value = eval(input.value);
});
