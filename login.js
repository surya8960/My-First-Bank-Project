let gotp = document.querySelector("#gotp");
let btn = document.querySelector("#btn");
let msotp = document.getElementById("msotp");
let form = document.getElementById("form");
let eye = document.querySelector(".eye");
let chap = document.querySelector(".chap");
let chapter = document.querySelector(".chapter");
chap.style.display = `none`;
chapter.style.display = `none`;
otp.style.display = `none`;

let eu = document.getElementById("usererror");
let ep = document.getElementById("passeorror");


eye.addEventListener("click", () => {
  let pass = document.getElementById("pass");
  if(pass.type == "password") {
    pass.type = "text";
  } else {
    pass.type = "password";
  }
});


let rotp = Math.floor(Math.random() * 9000 + 1000);
let chaps = Math.floor(Math.random() * 9000 + 1000);

gotp.addEventListener("click", function () {
  setTimeout(function () {
    msotp.innerHTML = `Your Otp Is : ${rotp}`;
    otp.style.display = "block";
    chap.innerHTML = `${chaps}`
    chap.style.display = `block`;
    chapter.style.display = `block`;
  }, 3000);
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let pass = document.getElementById("pass").value;
  let otp = document.querySelector("#otp").value;

  let user = document.getElementById("user").value;
  
  chapter = document.querySelector(".chapter").value;
  if (user == "admin" && pass == 123456 && otp == rotp && chapter == chaps) {
    alert("login Successful ");
    alert("Please Wait!");

    setTimeout(() => {
      location.assign("./main_bank.html");
    }, 2000);
  } else {
    console.log("error");
    ep.innerHTML = "Wrong Password";
  }
});
