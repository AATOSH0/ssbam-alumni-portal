import React from "react";

const Message = ({ msgData }) => {
  return (
    <div className="flex gap-2">
      <img
        src={msgData.image}
        className="h-8 w-8 bg-center object-cover rounded-full "
        alt={msgData.name}
      />
      <div className="bg-[#b4b1b133] px-2 py-1">
        <h3 className="text-blue-700">{msgData.name}</h3>
        <p className="text-white">{msgData.message}</p>
      </div>
    </div>
  );
};

export default Message;
