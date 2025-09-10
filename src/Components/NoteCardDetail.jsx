function NoteCardDetail({ note }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{note.title}</h1>
      {/* <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Category : {note.category}
      </h1> */}
      <p className="text-gray-700 leading-relaxed">{note.body}</p>
    </div>
  );
}

export default NoteCardDetail;
