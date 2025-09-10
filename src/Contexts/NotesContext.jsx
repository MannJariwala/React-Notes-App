import { createContext, useContext, useEffect, useState } from "react";

export const NotesContext = createContext();

export const useNotes = () => {
  return useContext(NotesContext);
};

export function NotesContextProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    const stored = localStorage.getItem("Notes");
    return stored ? JSON.parse(stored) : [];
  });

  const addNote = (note) => {
    setNotes((prev) => [{ ...note }, ...prev]);
  };

  useEffect(() => {
    localStorage.setItem("Notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const getNotes = localStorage.getItem("Notes");

    if (getNotes.length > 0) {
      setNotes(JSON.parse(getNotes));
    }
  }, []);

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((prevNote) => prevNote.id !== id));
  };

  const editNote = (id, note) => {
    setNotes((prev) =>
      prev.map((prevNote) => (prevNote.id === id ? note : prevNote))
    );
  };

  return (
    <NotesContext.Provider
      value={{ notes, setNotes, addNote, deleteNote, editNote }}
    >
      {children}
    </NotesContext.Provider>
  );
}
