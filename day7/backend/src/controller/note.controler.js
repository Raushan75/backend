const NodesModel = require("../model/notes.models");

const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;
    let newNotes = await NodesModel.create({
      title,
      description,
    });
    return res.status(201).json({
      message: "Note created successfully",
      data: newNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getNotesController = async (req, res) => {
  try {
    const allNotes = await NodesModel.find();
    res.status(200).json({
      message: "All notes fetch",
      data: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const getSingleNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let note = await NodesModel.findById(noteId);
    res.status(200).json({
      message: "message fetch successfully",
      data: note,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const updateNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let notes = await NodesModel.findByIdAndUpdate(noteId, body, { new: true });

    return res.status(200).json({
      message: "notes updated successfully",
      data: notes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const updateSingleEntityController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNoted = await NodesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });
    return res.status(200).json({
      message: "notes updated successfully",
      data: updatedNoted,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const deleteNotesCotroller = async (req, res) => {
  try {
    let notesId = req.params.id;
    await NodesModel.findByIdAndDelete(notesId);
    return res.status(200).json({
      message: "delete id successfully",
    });
  } catch (error) {
    return res.status(200).json({
      message: "notes updated successfully",
      data: notes,
    });
  }
};
module.exports = {
  createNotesController,
  getNotesController,
  getSingleNotesController,
  updateNotesController,
  deleteNotesCotroller,
  updateSingleEntityController,
};
