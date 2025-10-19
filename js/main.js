
var signUpName = document.getElementById('signUpName');
var signUpEmail = document.getElementById('signUpEmail');
var signUpPassword = document.getElementById('signUpPassword');
var loginMsg = document.getElementById('loginMsg');
var signinEmail = document.getElementById('signinEmail');
var signinPassword = document.getElementById('signinPassword');
var incorrectMsg = document.getElementById('incorrect');


var usersList = JSON.parse(localStorage.getItem("usersList")) || [];


function signUp() {
    var name = signUpName.value.trim();
    var email = signUpEmail.value.trim().toLowerCase();
    var password = signUpPassword.value.trim();

    
    if (name === "" || email === "" || password === "") {
        loginMsg.innerHTML = `<span class="text-danger">Please fill all fields!</span>`;
        return;
    }

   
    var newUser = {
        name: name,
        email: email,
        password: password
    };

  
    usersList.push(newUser);
    localStorage.setItem("usersList", JSON.stringify(usersList));

   
    loginMsg.innerHTML = `<span class="text-success">Sign up successful! Redirecting to login...</span>`;

   
    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);
}



function login() {
    var email = signupEmail.value.trim().toLowerCase();
    var password = signupPassword.value.trim();

    if (email === "" || password === "") {
        incorrectMsg.innerHTML = `<span class="text-danger">Please enter your email and password!</span>`;
        return;
    }

    var storedUsers = JSON.parse(localStorage.getItem("usersList")) || [];

    var foundUser = storedUsers.find(function (user) {
        return user.email === email && user.password === password;
    });

    if (foundUser) {
        incorrectMsg.innerHTML = "";
        document.getElementById("loginMsg").innerHTML =
            `<span class="text-success">Success! Welcome ${foundUser.name}</span>`;
        localStorage.setItem("loggedInUser", foundUser.name);

        setTimeout(function () {
            window.location.href = "home.html"; 
        }, 1500);
    } else {
        incorrectMsg.innerHTML = `<span class="text-danger">Incorrect email or password!</span>`;
    }
}
