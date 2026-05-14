const mongoose = require('mongoose');

const stlFileSchema =
  new mongoose.Schema({

    originalName: {

      type: String,

      required: true
    },

    filename: {

      type: String,

      required: true
    },

    filePath: {

      type: String,

      required: true
    },

    fileSize: {

      type: Number,

      required: true
    },

    uploadedAt: {

      type: Date,

      default: Date.now
    }

  });

module.exports =
  mongoose.model(
    'STLFile',
    stlFileSchema
  );