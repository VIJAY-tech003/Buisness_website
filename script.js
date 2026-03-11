document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault()

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let message=document.getElementById("message").value
let result=document.getElementById("formMessage")

if(name.length<3){
result.innerText="Name must be at least 3 characters"
result.style.color="red"
return
}

if(message.length<10){
result.innerText="Message must be at least 10 characters"
result.style.color="red"
return
}

result.innerText="Message sent successfully!"
result.style.color="green"

})