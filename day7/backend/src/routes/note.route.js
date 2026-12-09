const express = require("express");
const {
  createNotesController,
  getNotesController,
  getSingleNotesController,
  updateNotesController,
  deleteNotesCotroller,
  updateSingleEntityController,
} = require("../controller/note.controler");
const router = express.Router();


router.post("/create", createNotesController);
router.get("/allNotes", getNotesController);
router.get("/:id", getSingleNotesController);
router.put("/:id", updateNotesController);
router.patch("/:id/single", updateSingleEntityController);
router.delete("/:id", deleteNotesCotroller);
module.exports = router;
