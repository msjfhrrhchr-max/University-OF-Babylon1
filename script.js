var registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
  event.preventDefault();

  var fullName = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var department = document.getElementById("department").value;
  var formMessage = document.getElementById("formMessage");

  if (fullName === "" || email === "" || department === "") {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  formMessage.textContent = "Thank you, " + fullName + ". Your request has been prepared successfully.";
  registrationForm.reset();
});
