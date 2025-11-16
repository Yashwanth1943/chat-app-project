const express = require("express");
const cors = require("cors");
const { sessions } = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// Generate a simple new session ID
function generateSessionId() {
  return "session-" + Math.random().toString(36).substr(2, 9);
}

/* ----------------------------------------------------
   1) GET all sessions (for sidebar)
---------------------------------------------------- */
app.get("/api/sessions", (req, res) => {
  const minimalSessions = sessions.map(s => ({
    id: s.id,
    title: s.title
  }));
  res.json(minimalSessions);
});

/* ----------------------------------------------------
   2) GET new chat → return new session ID
---------------------------------------------------- */
app.get("/api/new-chat", (req, res) => {
  const id = generateSessionId();
  const newSession = {
    id,
    title: "New Session",
    history: []
  };

  sessions.push(newSession);
  res.json({ sessionId: id });
});

/* ----------------------------------------------------
   3) GET full session history
---------------------------------------------------- */
app.get("/api/session/:id", (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  res.json(session);
});

/* ----------------------------------------------------
   4) POST user question → return mock structured answer
---------------------------------------------------- */
app.post("/api/chat/:id", (req, res) => {
  const { id } = req.params;
  const { question } = req.body;

  const session = sessions.find(s => s.id === id);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  // Mock structured data response
  const answer = {
    description: "Here is a structured response for your query.",
    table: {
      columns: ["Key", "Value"],
      rows: [
        ["Question asked", question],
        ["Generated value", Math.floor(Math.random() * 1000)]
      ]
    }
  };

  // Save to session history
  session.history.push({ question, answer });

  res.json(answer);
});

/* ----------------------------------------------------
   Start server
---------------------------------------------------- */
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
