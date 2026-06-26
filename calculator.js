
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let value = btn.innerText;

    if (value === "C") {
      expression = "";
      display.value = "";
    }
    else if (value === "=") {
      try {
        expression = expression
          .replace(/×/g, "*")
          .replace(/÷/g, "/");

        display.value = eval(expression);
        expression = display.value;
      } catch {
        display.value = "Error";
        expression = "";
      }
    }
    else {
      expression += value;
      display.value = expression;
    }
  });
});