const express = require("express");
const router = express.Router();
const c = require("../controllers/newsController");
const { protect } = require("../middleware/auth");
const multer = require("multer");
const { storage } = require("../config/cloudinary");

const upload = multer({ storage });

router.get("/", c.getNews);
router.get("/all", protect, c.getAllNews);
router.get("/:slug", c.getNewsBySlug);
router.post("/", protect, upload.single("image"), c.createNews);
router.put("/:id", protect, upload.single("image"), c.updateNews);
router.delete("/:id", protect, c.deleteNews);

module.exports = router;
