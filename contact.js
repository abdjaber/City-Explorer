const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');

  if (name === "" || email === "" || subject === "" || message === "") {
    alert("Please fill in all fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address!");
    return;
  }

  if (!gender) {
    alert("Please select your gender!");
    return;
  }

  alert("Message sent successfully!");

  form.reset();
});