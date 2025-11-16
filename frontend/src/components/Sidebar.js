import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ sessions }) {
  return (
    <div className="w-64 border-r dark:border-gray-700 p-4 h-screen overflow-auto bg-white dark:bg-gray-900">
      <h2 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-200">
        Sessions
      </h2>

      <div className="space-y-2">
        {sessions.map((s) => (
          <Link
            key={s.id}
            to={`/chat/${s.id}`}
            className="block p-3 rounded-lg bg-gray-100 dark:bg-gray-800 
                       text-gray-700 dark:text-gray-200 
                       hover:bg-gray-200 dark:hover:bg-gray-700 
                       transition shadow-sm"
          >
            {s.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
