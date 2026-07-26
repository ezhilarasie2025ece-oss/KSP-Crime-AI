const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");

function sendMessage() {

    let message = input.value.trim();

    if(message==="") return;

    chatBox.innerHTML += `
    <div class="user">${message}</div>
    `;

    let reply="Sorry, I don't understand.";

    if(message.toLowerCase().includes("robbery")){
        reply="✅ Found 25 robbery cases in Bengaluru.";
    }

    else if(message.toLowerCase().includes("murder")){
        reply="✅ Found 10 murder cases.";
    }

    else if(message.toLowerCase().includes("fraud")){
        reply="✅ Found 18 fraud cases.";
    }

    else if(message.toLowerCase().includes("cyber")){
        reply="✅ Found 40 cyber crime cases.";
    }

    chatBox.innerHTML += `
    <div class="bot">${reply}</div>
    `;

    input.value="";
    chatBox.scrollTop=chatBox.scrollHeight;
}

function startListening(){

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition=new SpeechRecognition();

recognition.lang="en-US";

recognition.start();

recognition.onresult=function(event){

input.value=event.results[0][0].transcript;

sendMessage();

}

}