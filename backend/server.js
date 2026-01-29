const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection with logs
mongoose
  .connect("mongodb://mongo:27017/notes")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const NoteSchema = new mongoose.Schema({
  content: String,
});

const Note = mongoose.model("Note", NoteSchema);

// ✅ GET notes
app.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST note
app.post("/notes", async (req, res) => {
  try {
    const note = new Note({ content: req.body.content });
    await note.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔥 CRITICAL FIX
app.listen(5000, "0.0.0.0", () =>
  console.log("Backend running on port 5000")
);
