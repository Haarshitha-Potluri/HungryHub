import React, { useState } from "react";

function SmartBiteAssistant() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };

    // 🔥 Smart AI-like logic
    let botReply = "🍔 Try our popular Burger or Pizza!";

    if (input.toLowerCase().includes("spicy")) {
      botReply = "🔥 Try Chicken Pasta!";
    } else if (input.toLowerCase().includes("healthy")) {
      botReply = "🥗 Try nachos!";
    } else if (input.toLowerCase().includes("sweet")) {
      botReply = "🍨 Try Ice Cream or Brownie!";
    } else if (input.toLowerCase().includes("fast")) {
      botReply = "⚡ Try Sandwich or Fries!";
    }

    const botMessage = { text: botReply, sender: "bot" };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <h3 style={styles.title}>🤖 SmartBite Assistant</h3>

      {/* CHAT AREA */}
      <div style={styles.chatBox}>
        {messages.length === 0 && (
          <p style={{ textAlign: "center", color: "#777" }}>
            Ask me what you want to eat 🍽
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.sender === "user"
                ? styles.userMessage
                : styles.botMessage
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="e.g. I want something spicy..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button onClick={handleSend} style={styles.button}>
          Send
        </button>
      </div>

    </div>
  );
}

const styles = {
  container: {
    width: "350px",
    margin: "30px auto",
    padding: "15px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    color: "#ff5722"
  },

  chatBox: {
    height: "220px",
    overflowY: "auto",
    marginBottom: "10px",
    padding: "10px",
    background: "#fff8f0",
    borderRadius: "8px"
  },

  userMessage: {
    textAlign: "right",
    margin: "6px",
    padding: "8px",
    background: "#ff7043",
    color: "white",
    borderRadius: "10px"
  },

  botMessage: {
    textAlign: "left",
    margin: "6px",
    padding: "8px",
    background: "#2e7d32",
    color: "white",
    borderRadius: "10px"
  },

  inputBox: {
    display: "flex",
    gap: "5px"
  },

  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  button: {
    padding: "8px 12px",
    background: "#ff7043",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default SmartBiteAssistant;