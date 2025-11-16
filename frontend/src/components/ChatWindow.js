import React, { useEffect, useState } from "react";
import TableResponse from "./TableResponse";
import ChatInput from "./ChatInput";
import AnswerFeedback from "./AnswerFeedback";

export default function ChatWindow({ sessionId }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => setSession(data));
  }, [sessionId]);

  const sendMessage = (question) => {
    fetch(`http://localhost:5000/api/chat/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    })
      .then((res) => res.json())
      .then(() =>
        fetch(`http://localhost:5000/api/session/${sessionId}`)
          .then((res) => res.json())
          .then((data) => setSession(data))
      );
  };

  if (!session) return <div className="p-6">Loading...</div>;

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-4 border-b dark:border-gray-700 bg-white dark:bg-gray-900">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">
          Session: {sessionId}
        </h2>
      </div>

      <div className="flex-1 p-4 overflow-auto space-y-4">
        {session.history.map((msg, index) => (
          <div
            key={index}
            className="p-4 bg-white dark:bg-gray-800 
                       rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              You: {msg.question}
            </p>

            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {msg.answer.description}
            </p>

            <TableResponse table={msg.answer.table} />

            <AnswerFeedback />
          </div>
        ))}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
}
