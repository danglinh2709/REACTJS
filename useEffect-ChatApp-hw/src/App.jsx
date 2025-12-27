import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [sendMessage, setSendMessage] = useState([]);
  // sendMessage is a array include all messages

  // simulate users send message after 5 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setSendMessage((prev) => [
  //       ...prev,
  //       { from: "Friend", text: "Hello Linh, How are you ?" },
  //       { from: "Marry", text: "Hi guys" },
  //     ]);
  //   }, 15000000);

  //   return () => clearInterval(interval);
  // }, []);

  // nhan tin nhan
  useEffect(() => {
    const handleReceiveMessage = (e) => {
      const newMessage = e.detail;
      setSendMessage((prev) => [...prev, newMessage]);
    };

    window.addEventListener("chat-message", handleReceiveMessage);

    return () => {
      window.removeEventListener("chat-message", handleReceiveMessage);
    };
  }, []);

  //
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "chat-message") {
        const newMessage = JSON.parse(e.newValue);
        setSendMessage((prev) => [...prev, newMessage]);
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // function send message
  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = {
      from: "You",
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    // add tab currently
    setSendMessage((prev) => [...prev, newMessage]);

    localStorage.setItem("chat-message", JSON.stringify(newMessage));

    // bắn event to tabs receive message
    // window.dispatchEvent(
    //   new CustomEvent("chat-message", {
    //     detail: newMessage,
    //   })
    // );

    // setSendMessage((prev) => [...prev, { from: "You", text: input }]);
    // prev is list old message (old value , sendMessage before update),
    // [...prev,{}]: remain list old message and add a new message in bottom table
    // new message has 2 proporties => from: You (know who send) and text:input (main content you type in input)
    setInput(""); // after send message, input is reseted
  };
  return (
    <>
      <div className="chatapp">
        <h1>Mini Chat App</h1>

        {/* show user send message and content message */}
        <div className="content-message">
          {sendMessage.map((msg, index) => (
            <div key={index}>
              <strong>{msg.from}: </strong>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="input-btn">
          <input
            type="text"
            placeholder="Nhập tin nhắn..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleSend}>Gửi</button>
        </div>
      </div>
    </>
  );
}

export default App;
