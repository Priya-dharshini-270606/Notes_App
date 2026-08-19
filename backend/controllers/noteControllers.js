const noteModel = require("../models/notemodels");

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const user_id = req.user.id;

    await noteModel.createNote(user_id, title, content);
    res.json({ message: "Note created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const user_id = req.user.id;
    const notes = await noteModel.getNotes(user_id);
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user_id = req.user.id;
    const { title, content } = req.body;

    const result = await noteModel.updateNote(id, user_id, title, content);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user_id = req.user.id;

    const result = await noteModel.deleteNote(id, user_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createNote, getNotes, updateNote, deleteNote };