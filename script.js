const form = document.getElementById("form");

form.addEventListener("submit", function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value
  const age = 49
  alert(`Your email address is ${email} and your password is ${password}`); 
});
