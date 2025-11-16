import React from "react";

export default function AnswerFeedback() {
  return (
    <div className="flex gap-3 mt-3">
      <button className="p-2 bg-gray-200 dark:bg-gray-700 
                         rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
        👍
      </button>
      <button className="p-2 bg-gray-200 dark:bg-gray-700 
                         rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
        👎
      </button>
    </div>
  );
}
