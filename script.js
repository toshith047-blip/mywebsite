function login(){

var username = document.getElementById("username").value;
var password = document.getElementById("password").value;

if(username == "admin" && password == "1234"){
alert("Login Successful");
window.location = "dashboard.html";
}

else{
document.getElementById("message").innerHTML = "Wrong username or password";
}

}