import React from "react";

const NotesCards = ({ note, deleteNote, updatedNote }) => {
  return (
    <div className="w-[30%] flex flex-col gap-4 border border-gray-500 p-4 rounded-xl">
      <h1>{note.title}</h1>
      <p className="text-sm">
        {note.description.length > 20
          ? note.description.substring(0, 20)
          : note.description}
      </p>
      <div className="flex justify-between">
        <button
          onClick={() => updatedNote(note)}
          className="p-2 bg-yellow-600 text-white rounded"
        >
          Update
        </button>
        <button
          onClick={() => deleteNote(note._id)}
          className="p-2 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NotesCards;
