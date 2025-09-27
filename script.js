// Form validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name.length < 3) {
    alert("The name must have at least 3 characters.");
    return;
  }
  if (email === "") {
    alert("The email cannot be empty.");
    return;
  }

  alert("Form submitted successfully! Thank you for contacting us.");
});

// Dynamic button event
document.getElementById("toggleInfo").addEventListener("click", function() {
  let info = document.getElementById("extraInfo");
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
});