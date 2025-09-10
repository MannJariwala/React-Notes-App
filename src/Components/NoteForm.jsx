import React, { useState } from "react";
import { useNotes } from "../Contexts/NotesContext";

function NoteForm({ onClose }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const { addNote } = useNotes();

  return (
    <div className="fixed inset-0 bg-indigo-100 bg-opacity-5 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Create a New Note</h2>
        <input
          type="text"
          placeholder="Title"
          className="w-full border px-3 py-2 mb-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          className="w-full border px-3 py-2 mb-3 rounded"
          rows={10}
          cols={50}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              addNote({
                id: Date.now(),
                title,
                body,
              });
              onClose();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteForm;
