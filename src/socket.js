//local code

// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000");

// export default socket;

//host code
import { io } from "socket.io-client";

const socket = io("https://awesome-chat-backend.onrender.com", {
  transports: ["websocket"], // ensures websocket transport
});

export default socket;

