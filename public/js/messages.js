loadMessages();

async function loadMessages(){

    const response =
    await fetch(
        "/api/messages"
    );

    const messages =
    await response.json();

    const windowDiv =
    document.getElementById(
        "chatWindow"
    );

    if(!windowDiv) return;

    windowDiv.innerHTML = "";

    messages.forEach(msg=>{

        windowDiv.innerHTML += `

            <div class="message">

                <strong>
                    ${msg.sender_name}
                </strong>

                <p>
                    ${msg.message}
                </p>

            </div>

        `;
    });
}

document
.getElementById("messageForm")
?.addEventListener(
"submit",
sendMessage
);

async function sendMessage(e){

    e.preventDefault();

    await fetch(
        "/api/messages",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                message:
                messageInput.value
            })
        }
    );

    messageInput.value = "";

    loadMessages();
}

setInterval(
loadMessages,
5000
);
