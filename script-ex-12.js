const buttons = document.querySelectorAll(".details-button");
const details = document.querySelectorAll(".program-details");

    console.log(buttons);

    // hide all details divs
    details.forEach(function(item) {
      item.style.display = "none";
    });

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    console.log(button.dataset.target + " was clicked!");

     details.forEach(function(item) {
      item.style.display = "none";
    });

    // find and show the relevant program details
    const target = button.dataset.target;
    document.getElementById(target).style.display = "block";
  });

});

const form = document.querySelector("#registration-form");
const confirmation = document.querySelector("#confirmation-message");

console.log(confirmation);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#registration-name").value;
    const program = document.querySelector("#registration-program").value;
''
    const message = "Thank you, " + name + ", for registering for " + program + "!";

    console.log(message);

    confirmation.textContent = message;

    confirmation.hidden = false;

});