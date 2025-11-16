import React from "react";

export default function TableResponse({ table }) {
  return (
    <div className="overflow-auto mt-2">
      <table className="w-full border rounded-lg overflow-hidden text-sm">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
          <tr>
            {table.columns.map((c, i) => (
              <th key={i} className="border p-2 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {table.rows.map((row, r) => (
            <tr
              key={r}
              className="odd:bg-white even:bg-gray-50 
                         dark:odd:bg-gray-800 dark:even:bg-gray-900"
            >
              {row.map((cell, c) => (
                <td key={c} className="border p-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
