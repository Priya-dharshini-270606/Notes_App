const express = require("express");
const router = express.Router();

const noteController = require("../controllers/noteControllers");
const verifyToken = require("../middleware/authMiddleware");

router.post("/create", verifyToken, noteController.createNote);
router.get("/", verifyToken, noteController.getNotes);
router.put("/update/:id", verifyToken, noteController.updateNote);
router.delete("/delete/:id", verifyToken, noteController.deleteNote);

module.exports = router;