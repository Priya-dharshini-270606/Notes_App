import React, { useState, useEffect } from "react";
import API from "../api";

function Notes({ logout }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  // ⭐ NEW: search
  const [search, setSearch] = useState("");

  // 📌 NEW: pinned notes
  const [pinned, setPinned] = useState([]);

  const loadNotes = async () => {
    const res = await API.get("/api/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const createNote = async () => {
    await API.post("/api/notes/create", { title, content });
    setTitle("");
    setContent("");
    loadNotes();
  };

  const updateNote = async (id) => {
    await API.put(`/api/notes/update/${id}`, { title, content });
    setEditingId(null);
    setTitle("");
    setContent("");
    loadNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/api/notes/delete/${id}`);
    loadNotes();
  };

  const editNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // 📌 toggle pin
  const togglePin = (id) => {
    if (pinned.includes(id)) {
      setPinned(pinned.filter((p) => p !== id));
    } else {
      setPinned([...pinned, id]);
    }
  };

  return (
    <div className="notes-container">

      {/* HEADER */}
      <div className="notes-header">
        <h1>Notes</h1>

        <button className="logout-btn" onClick={logout}>
          Logout 🚪
        </button>
      </div>

      {/* ⭐ SEARCH */}
      <input
        type="text"
        className="search-box"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ADD NOTE */}
      <div className="add-note">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={editingId ? () => updateNote(editingId) : createNote}>
          {editingId ? "Update Note" : "Add Note"}
        </button>
      </div>

      {/* NOTES LIST */}
      <div className="notes-list">
        {[...notes]
          // 📌 pinned first
          .sort((a, b) => pinned.includes(b.id) - pinned.includes(a.id))

          // ⭐ search filter
          .filter((note) =>
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            note.content.toLowerCase().includes(search.toLowerCase())
          )

          .map((note) => (
            <div className="note" key={note.id}>

              <h3>
                {note.title}
                {pinned.includes(note.id) && " 📌"}
              </h3>

              <p>{note.content}</p>

              {/* 🕒 LAST EDITED (frontend time) */}
              <small>
                Last Edited: {new Date().toLocaleString()}
              </small>

              <div className="note-actions">

                <button onClick={() => togglePin(note.id)}>
                  {pinned.includes(note.id) ? "Unpin" : "Pin 📌"}
                </button>

                <button className="edit-btn" onClick={() => editNote(note)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={() => deleteNote(note.id)}>
                  Delete
                </button>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Notes;