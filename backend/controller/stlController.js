const STLFile =
  require('../models/STLFile');

exports.uploadSTL =
async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        success: false,

        message: 'No STL uploaded'
      });
    }

    const stl =
      await STLFile.create({

        originalName:
          req.file.originalname,

        filename:
          req.file.filename,

        filePath:
          req.file.path,

        fileSize:
          req.file.size
      });

    res.json({

      success: true,

      stl
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message
    });
  }
};

exports.getAllSTLFiles =
async (req, res) => {

  try {

    const files =
      await STLFile.find()
      .sort({
        uploadedAt: -1
      });

    res.json(files);

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message
    });
  }
};