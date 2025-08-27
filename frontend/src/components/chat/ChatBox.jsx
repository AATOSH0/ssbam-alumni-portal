import React from "react";
import Message from "./Message";

const ChatBox = () => {
  // data by server
  const msgData = {
    name: "Aatosh",
    image:
      "https://images.unsplash.com/photo-1554126807-6b10f6f6692a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ym95fGVufDB8fDB8fHww",
    message: "hi kaise ho",
  };

  return (
    <div className="w-full h-[80%] px-1 py-2">
      <div className="h-[100%] py-5 px-3 flex flex-col-reverse items-start gap-4 overflow-auto myScroll">
        {/* make array loop and start creating messages */}
        <Message msgData={msgData} />
      </div>
    </div>
  );
};

export default ChatBox;
