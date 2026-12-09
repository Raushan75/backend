import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import NotesCards from "./components/notesCards";

const App = () => {
  const [formValues, setFormValues] = useState({});
  const [allNotes, setAllNotes] = useState([]);
  const [updateNotedId, setUpdateNoteId] = useState(null);
  const handleChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  let getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:2000/notes/allNotes");
      console.log(res);
      setAllNotes(res.data.data);
    } catch (error) {
      console.log("error in get all notes api", error);
    }
  };
  let deletenote = async (id) => {
    try {
      let res = await axios.delete(`http://localhost:2000/notes/${id}`);
      console.log(res);
      getAllNotes();
    } catch (error) {
      console.log("error in delete note", error);
    }
  };
  useEffect(() => {
    getAllNotes();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (updateNotedId) {
      let res = await axios.put(
        ` http://localhost:2000/notes/${updateNotedId}`,
        formValues,
      );
      console.log(res);
      setUpdateNoteId(null);
    } else {
      let res = await axios.post(
        "http://localhost:2000/notes/create",
        formValues,
      );
      console.log(res);
    }
    setFormValues({
      title: "",
      description: "",
    });
    getAllNotes();
  };

  let updatedNote = async (note) => {
    console.log(note);
    setUpdateNoteId(note._id);
    setFormValues({
      title: note.title,
      description: note.description,
    });
  };
  return (
    <div className="h-screen p-5 flex flex-col gap-5">
      <h1 className="text-3xl font-semibold">Notes App</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-amber-100 gap-5 w-70 flex flex-col border rounded-2xl p-4"
      >
        <input
          name="title"
          value={formValues.title || ""}
          onChange={handleChange}
          type="text"
          placeholder="Title"
          className="p-2 outline-none text-xl rounded border border-white"
        />
        <input
          minLength={20}
          required
          name="description"
          value={formValues.description || ""}
          onChange={handleChange}
          type="text"
          placeholder="Description"
          className="p-2 outline-none text-xl rounded border border-white"
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">
          {updateNotedId ? "Update Now" : "Add Now"}
        </button>
      </form>

      <div className="flex gap-4">
        {allNotes.map((val) => (
          <NotesCards
            key={val._id}
            note={val}
            deleteNote={deletenote}
            updatedNote={updatedNote}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
