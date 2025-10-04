const chatbox = document.getElementById("chatbox");
const input = document.getElementById("user-input");
const button = document.getElementById("send-btn");

function appendMessage(sender, text) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.innerText = text;
  chatbox.appendChild(message);
  chatbox.lastElementChild?.scrollIntoView({ behavior: "smooth" });

}

button.onclick = async function () {
  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  try {
    const response = await fetch("http://localhost:3000/api/chatbot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await response.json();
    appendMessage("bot", data.reply || "Sorry, I didn’t understand that.");
  } catch (err) {
    appendMessage("bot", "⚠️ Error: Could not connect to the server.");
  }
};
