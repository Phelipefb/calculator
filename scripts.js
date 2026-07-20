const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  if (display.value == "") {
    display.value = "Display vazio!";
    setTimeout(() => {
      clearDisplay();
    }, 1000); 
  } else {
    try {
      display.value = eval(display.value);
    } catch (error) {
      display.value = "Error";
      setTimeout(() => {
        clearDisplay();
      }, 1000); 
    }
  }
}
