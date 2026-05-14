const mongoose = require('mongoose');

const stlUploadSchema = new mongoose.Schema({

  originalName: {
    type: String,
    required: true
  },

  filename: {
    type: String,
    required: true
  },

  path: {
    type: String,
    required: true
  },

  size: {
    type: Number,
    required: true
  },

  dimensions: {
    width: {
      type: Number,
      default: 0
    },

    height: {
      type: Number,
      default: 0
    },

    depth: {
      type: Number,
      default: 0
    }
  },

  volume: {
    type: Number,
    default: 0
  },

  material: {
    type: String,
    default: 'PLA'
  },

  estimatedPrice: {
    type: Number,
    default: 0
  },

  uploadDate: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  'STLUpload',
  stlUploadSchema
);