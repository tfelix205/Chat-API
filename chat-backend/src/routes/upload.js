const express = require("express");
const multer = require("multer");
const {v4: uuid} = require("uuid");


const router = express.Router()

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, uuid() + "_" + file.originalname);
    }
});

const uploads = multer({ storage });


router.post("/", uploads.single("file", (req, res) => {
    res.json({ fileUrl: "uploads/" + req.file.filename });
}));


module.exports = router;