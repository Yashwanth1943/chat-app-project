import React, { useState } from "react";

export default function ChatInput({ onSend }) {
  const [msg, setMsg] = useState("");

  return (
    <form
      className="flex gap-2 p-4 border-t dark:border-gray-700 bg-white dark:bg-gray-900"
      onSubmit={(e) => {
        e.preventDefault();
        if (!msg.trim()) return;
        onSend(msg);
        setMsg("");
      }}
    >
      <input
        className="flex-1 p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 
                   border-gray-300 dark:border-gray-700 
                   text-gray-800 dark:text-gray-200"
        placeholder="Ask something..."
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition 
                   text-white rounded-lg"
      >
        Send
      </button>
    </form>
  );
}
