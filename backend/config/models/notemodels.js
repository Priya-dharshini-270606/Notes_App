const db = require("../config/db");

const createNote = async (user_id, title, content) => {
  const sql = "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)";
  const [result] = await db.query(sql, [user_id, title, content]);
  return result;
};

const getNotes = async (user_id) => {
  const sql = "SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC";
  const [rows] = await db.query(sql, [user_id]);
  return rows;
};

const updateNote = async (id, user_id, title, content) => {
  const sql =
    "UPDATE notes SET title=?, content=? WHERE id=? AND user_id=?";
  const [result] = await db.query(sql, [title, content, id, user_id]);
  return result;
};

const deleteNote = async (id, user_id) => {
  const sql = "DELETE FROM notes WHERE id=? AND user_id=?";
  const [result] = await db.query(sql, [id, user_id]);
  return result;
};

module.exports = { createNote, getNotes, updateNote, deleteNote };