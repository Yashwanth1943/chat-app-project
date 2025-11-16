import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ThemeToggle from "./components/ThemeToggle";
import ChatWindow from "./components/ChatWindow";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import "./App.css";

function ChatPage() {
  const { sessionId } = useParams();
  return <ChatWindow sessionId={sessionId} />;
}

export default function App() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then((r) => r.json())
      .then((d) => setSessions(d));
  }, []);

  const newChat = () => {
    fetch("http://localhost:5000/api/new-chat")
      .then((r) => r.json())
      .then((d) => navigate(`/chat/${d.sessionId}`));
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900">
      <Sidebar sessions={sessions} />

      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b dark:border-gray-700 flex justify-between">
          <button
            onClick={newChat}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            New Chat
          </button>
          <ThemeToggle />
        </div>

        <Routes>
          <Route path="/" element={<div className="p-6">Start a new chat.</div>} />
          <Route path="/chat/:sessionId" element={<ChatPage />} />
        </Routes>
      </div>
    </div>
  );
}
