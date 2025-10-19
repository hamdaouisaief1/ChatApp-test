import { useState, useEffect } from "react";
import io from "socket.io-client";
import "./App.css";
const socket = io("http://localhost:3002");

function App() {
  // store the msg bein typed
  const [message, setMessage] = useState("");
  // store list of all msgs
  const [messageList, setMessageList] = useState([]);

  useEffect(() => {
    // Listen for 'receive_message' events from server
    socket.on("receive_message", (data) => {
      // add new msgs to the list
      setMessageList((list) => [...list, data]);
    });

    // remove event listner when component unmountttt
    return () => socket.off("receive_message");
  }, []);

  const sendMessage = () => {
    // Emit 'send_message' event to server with message data
    socket.emit("send_message", message);
    // clear input after sending the mes
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h1 className="chat-header">chat app</h1>

      <div className="messages-container">
        {messageList.map((msg, index) => (
          <div key={index} className="message">
            {" "}
            {msg}{" "}
          </div>
        ))}
      </div>

      <div className="input-container">
        <input
          type="text"
          placeholder="Type your message..."
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          className="message-input"
        />
        <button onClick={sendMessage} className="send-button">
          send
        </button>
      </div>
    </div>
  );
}

export default App;
