const multer = require("multer");
const path = require("path");

// const uploadPath = path.join(__dirname, '../../uploads')

const multerOption = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
  limits: {
    fileSize: 1024 * 1024 * 5, // 5 MB limit
  },
});

const uploader = multer({ storage: multerOption });

module.exports = {
  uploader,
};
