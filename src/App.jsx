import { useEffect, useState } from "react";
import "./App.css";
import NoteList from "./NoteList";
import SearchNote from "./Components/SearchNote";
import NoteForm from "./Components/NoteForm";

function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="min-h-96 bg-gray-100 p-6">
      <header className="mb-6 text-center flex flex-row justify-around">
        <h1 className="text-4xl font-bold text-gray-800">Notes App</h1>
        <SearchNote />
      </header>

      <div className="p-4">
        {/* Button to open modal */}
        <button
          onClick={() => setShow((prev) => !prev)}
          className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          + New Note
        </button>
      </div>
      {show && <NoteForm onClose={() => setShow(false)} />}
      <NoteList />
    </div>
  );
}

export default App;
