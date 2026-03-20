function signup(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let user={email,password}

let users=JSON.parse(localStorage.getItem("users")) || []

users.push(user)

localStorage.setItem("users",JSON.stringify(users))

alert("Signup successful")

window.location="login.html"

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let users=JSON.parse(localStorage.getItem("users")) || []

let user=users.find(u => u.email===email && u.password===password)

if(user && user.email===email && user.password===password){

alert("Login successfully")

window.location="index.html"

}else{

alert("Invalid login")

}

}

function guestLogin(){

window.location="index.html"

}
function logout(){
localStorage.removeItem("currentUser")
window.location="login.html"
}