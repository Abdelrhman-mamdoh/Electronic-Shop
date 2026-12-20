let username = document.querySelector("#userName");
let email = document.querySelector("#Email");
let password = document.querySelector("#Password");
let submit = document.querySelector("#Submit");

submit.addEventListener("click", function (e) {
  e.preventDefault();
  if (username.value === "" || email.value === "" || password.value === "") {
    alert("Please fill Data");
  } else {
    localStorage.setItem("username", username.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("password", password.value);
    setTimeout(() => {
      window.location="Login.html"
    }, 1500);
  }

});
