let email = document.querySelector("#Email");
let password = document.querySelector("#Password");
let submit = document.querySelector("#Submit");

let getemail = localStorage.getItem("email");
let getpassword = localStorage.getItem("password");

submit.addEventListener("click", function (e) {
  e.preventDefault();
  if (email.value === "" || password.value === "") {
    alert("Please fill Data");
  } else {
    if (
      email.value.trim() === getemail &&
      password.value.trim() === getpassword
    ) {
      alert("Sign Up Succesed");
      setTimeout(() => {
        window.location = "index.html";
      }, 1500);
      localStorage.setItem("isloggedin",true)
    }else{
      alert("Invalied Data")
    }
  }
});
