const chatContainer = document.getElementById("chat-container");
const userInput = document.getElementById("user-input");

// Dummy responses for now
const botReplies = {
  "fever": "For fever: Stay hydrated, take rest, and use paracetamol if needed. If it persists, consult a doctor.",
  "headache": "For headache: Rest in a quiet room, drink water, and take a mild pain reliever if required.",
  "cough": "For cough: Drink warm fluids, avoid cold foods, and consider honey + warm water.",
  "default": "I'm here to help! Please provide symptoms like fever, cough, or headache."
};

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  // Display user message
  displayMessage(message, "user");

  // Bot reply after short delay
  setTimeout(() => {
    const reply = getBotReply(message);
    displayMessage(reply, "bot");
  }, 500);

  userInput.value = "";
}

function displayMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");
  messageDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
  messageDiv.innerText = text;
  chatContainer.appendChild(messageDiv);

  // Auto scroll down
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function getBotReply(userText) {
  userText = userText.toLowerCase();
  if (userText.includes("fever")) return botReplies["fever"];
  if (userText.includes("headache")) return botReplies["headache"];
  if (userText.includes("cough")) return botReplies["cough"];
  return botReplies["default"];
}
