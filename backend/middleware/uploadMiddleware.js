const multer = require('multer');

const storage = multer.diskStorage({

  destination: function(req, file, cb) {
    cb(null, 'uploads/stl');
  },

  filename: function(req, file, cb) {

    const unique =
      Date.now() + '-' + file.originalname;

    cb(null, unique);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

module.exports = upload;