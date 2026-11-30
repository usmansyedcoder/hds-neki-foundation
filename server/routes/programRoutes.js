const express = require("express");
const router = express.Router();
const c = require("../controllers/programController");
const { protect } = require("../middleware/auth");
const multer = require("multer");
const { storage } = require("../config/cloudinary");

const upload = multer({ storage });

router.get("/", c.getPrograms);
router.get("/all", protect, c.getAllPrograms);
router.get("/:slug", c.getProgramBySlug);
router.post("/", protect, upload.single("image"), c.createProgram);
router.put("/:id", protect, upload.single("image"), c.updateProgram);
router.delete("/:id", protect, c.deleteProgram);

module.exports = router;
