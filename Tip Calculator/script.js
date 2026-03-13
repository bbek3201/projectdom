const billInput = document.getElementById("billinput");

const resultDisplay = document.querySelector(".zero p");

const resetBtn = document.getElementById("reset");

const tipButtons = document.querySelectorAll(".btn");

const sanitizeBillInput = (input) => {
  input = input.replace(/[^\d.]/g, "");

  if ((input.match(/\./g) || []).length > 1) {
    input = input.slice(0, -1);
  }

  return input;
};

billInput.addEventListener("input", () => {
  billInput.value = sanitizeBillInput(billInput.value);
});

tipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const bill = parseFloat(billInput.value);
    if (isNaN(bill) || bill <= 0) {
      alert("Bill input is empty");
      return;
    }
    const percent = parseFloat(button.innerText);

    const tipAmount = (bill * percent) / 100;

    resultDisplay.innerText = tipAmount.toFixed(2);
  });
});

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  resultDisplay.innerText = "00.0";
});
