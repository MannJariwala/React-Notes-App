import { FaTrash } from "react-icons/fa6";
import { IoMdSave } from "react-icons/io";
import { BsPencilSquare } from "react-icons/bs";
import { useNotes } from "../Contexts/NotesContext";
import { useState, useRef, useEffect } from "react";

function NoteCard({ note }) {
  const { deleteNote, editNote } = useNotes();
  const [isEditable, setIsEditable] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const textareaRef = useRef(null);

  const update = () => {
    editNote(note.id, { ...note, title, body });
    setIsEditable(false);
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    textarea.style.height = "auto"; // Reset height
    textarea.style.height = textarea.scrollHeight + "px"; // Set to scrollHeight
  }, [body]);

  return (
    <div className="mb-4 break-inside-avoid shadow-md rounded-2xl p-6 bg-indigo-100 hover:scale-105 duration-300">
      <div className="mb-4">
        <input
          title={title}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="text-3xl font-mono font-extrabold break-words uppercase"
          readOnly={!isEditable}
        />

        <textarea
          ref={textareaRef}
          style={{ resize: "none" }}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          type="text"
          className="text-lg text-zinc-600 mt-2 break-words w-full"
          readOnly={!isEditable}
        />
      </div>

      <div className="flex justify-center gap-2 mt-4">
        <button
          title={isEditable ? "Save" : "Edit"}
          onClick={() => {
            if (isEditable) update();
            else setIsEditable((prev) => !prev);
          }}
          className="bg-teal-700 text-white hover:scale-110 p-2 rounded-full duration-300 cursor-pointer"
        >
          {isEditable ? <IoMdSave /> : <BsPencilSquare />}
        </button>
        <button
          title="Remove/Delete"
          onClick={() => {
            if (confirm(`Do you want to delete ${title} note?`))
              deleteNote(note.id);
          }}
          className="bg-red-600 text-white hover:scale-110 p-2 rounded-full duration-300 cursor-pointer"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
