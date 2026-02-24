// const multer = require("multer");
// const path = require("path");
// const { v4: uuid } = require("uuid");

// const storage = multer.diskStorage({
//   destination: (req,file,cb)=>{
//     cb(null,"public/uploads/");
//   },
  

// filename:(req,file,cb)=>{
//   cb(null, uuid() + path.extname(file.originalname));
// }
// });

// module.exports = multer({ storage });

const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuid } = require("uuid");

// ✅ Auto-create uploads folder if it doesn't exist
const uploadDir = "public/uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, uuid() + path.extname(file.originalname));
  }
});

// ✅ Add file filter to reject non-images
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/;
  const isValid = allowed.test(path.extname(file.originalname).toLowerCase());
  if (isValid) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

module.exports = multer({ 
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB per file
});