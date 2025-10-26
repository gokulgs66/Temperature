let input = document.getElementById("inp");
      let farenheit = document.getElementById("faren");
      let celcius = document.getElementById("celci");
      let click = document.getElementById("see");
      let answer = document.getElementById("result");
      let temp;

      click.addEventListener("click", function () {
        if (farenheit.checked) {
          temp = (input.value * 9) / 5 + 32 + `°F`;
          answer.textContent = temp;
        } else if (celcius.checked) {
          temp = (input.value - 32) * (5 / 9) + `°C`;
          answer.textContent = temp;
        } else {
          answer.textContent = "Enter the valid input";
        }
      });