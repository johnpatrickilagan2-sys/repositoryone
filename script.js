document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let userType = document.getElementById("userType").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (userType === "user") {

        window.location.href = "user.html";

    } 
    else if (userType === "admin") {

        window.location.href = "admin.html";

    }

});