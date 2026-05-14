const express = require('express');

const multer = require('multer');

const path = require('path');


const {
  uploadSTL,
  getAllSTLFiles
} = require('../controller/stlController');

const router = express.Router();

/* Storage */

const storage = multer.diskStorage({

  destination: function(req, file, cb) {

    cb(
      null,
      'uploads/stl'
    );
  },

  filename: function(req, file, cb) {

    const uniqueName =
      Date.now() +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

/* File Filter */

const fileFilter = (
  req,
  file,
  cb
) => {

  if (
    file.mimetype ===
    'model/stl'
    ||
    file.originalname
    .toLowerCase()
    .endsWith('.stl')
  ) {

    cb(null, true);

  } else {

    cb(
      new Error(
        'Only STL files allowed'
      ),
      false
    );
  }
};

const upload = multer({

  storage,

  fileFilter
});

router.post(
  '/upload',
  upload.single('stl'),
  uploadSTL
);

router.get(
  '/files',
  getAllSTLFiles
);

module.exports = router;