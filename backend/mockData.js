// ---- Static mock data ----

// Predefined sessions list
let sessions = [
  {
    id: "session-1",
    title: "Sales Overview",
    history: [
      {
        question: "Show me monthly sales",
        answer: {
          description: "Here is the sales summary report.",
          table: {
            columns: ["Month", "Orders", "Revenue"],
            rows: [
              ["Jan", 1200, "₹1,50,000"],
              ["Feb", 900, "₹1,10,000"],
            ]
          }
        }
      }
    ]
  }
];

module.exports = { sessions };
