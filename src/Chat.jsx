import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

import socket from "./socket";


const Chat = () => {
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [partnerLeft, setPartnerLeft] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Socket event listeners
  useEffect(() => {
    socket.on("matched", (roomName) => {
      setRoom(roomName);
      setMessages([{ text: "You are connected!", from: "system" }]);
      setPartnerLeft(false);
    });

    socket.on("receive-message", (message) => {
      setMessages((prev) => [...prev, { text: message, from: "partner" }]);
    });

    socket.on("partner-left", () => {
      setPartnerLeft(true);
      setRoom(null);
    });

    return () => socket.off("matched").off("receive-message").off("partner-left");
  }, []);

 //
const startChat = () => {
  socket.emit("ready"); // tell backend you're ready to be matched
};

 //reconnect when user disconnet
useEffect(() => {
  socket.on("connect", () => console.log("Connected to backend"));
}, []);

 //

  const sendMessage = () => {
    if (!input.trim() || !room) return;
    socket.emit("send-message", { room, message: input });
    setMessages((prev) => [...prev, { text: input, from: "me" }]);
    setInput("");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "sans-serif" }}>
      {!room && !partnerLeft && (
        <button
          onClick={startChat}
          style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
          Start Chat
        </button>
      )}

      {partnerLeft && (
        <div>
          <p>Your partner left the chat.</p>
          <button onClick={startChat}>Find Another Partner</button>
        </div>
      )}

      {room && (
        <div>
          <div
            style={{
              border: "1px solid #ccc",
              height: "400px",
              overflowY: "scroll",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  textAlign: msg.from === "me" ? "right" : "left",
                  margin: "5px 0",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: "15px",
                    backgroundColor:
                      msg.from === "me" ? "#4caf50" : msg.from === "system" ? "#eee" : "#2196f3",
                    color: msg.from === "me" || msg.from === "partner" ? "#fff" : "#000",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef}></div>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            style={{
                flex: "1 1 auto",
                padding: "12px 15px",
                borderRadius: "25px",
                border: "1px solid #ccc",
                outline: "none",
                fontSize: "16px",
                backgroundColor: "#f9f9f9",
                transition: "all 0.2s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />

            <button onClick={sendMessage} style={{ padding: "10px 20px" }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
