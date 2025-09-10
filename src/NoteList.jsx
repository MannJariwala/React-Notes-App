import { useNotes } from "./Contexts/NotesContext";
import NoteCard from "./Components/NoteCard";
function NoteList() {
  const { notes } = useNotes();
  return (
    <div className="columns-1 sm:columns-2 md:columns-3 gap-4 px-4">
      {notes.length > 0 ? (
        notes.map((note) => <NoteCard key={note.id} note={note} />)
      ) : (
        <p className="w-full text-3xl text-red-500 text-center">
          No notes found
        </p>
      )}
    </div>
  );
}

export default NoteList;
