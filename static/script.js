const socket = io();

const username = prompt("Enter your name");

const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", function () {

    const message = input.value;

    if (message.trim() !== "") {

        socket.send(username + ": " + message);

        input.value = "";
    }
});

input.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        sendBtn.click();
    }

});

socket.on("message", function(msg){

    const li = document.createElement("li");

    li.textContent = msg;

    messages.appendChild(li);

});