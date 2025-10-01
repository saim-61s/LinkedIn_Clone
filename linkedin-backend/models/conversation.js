const mongoose = require('mongoose');

const ConvSchema = new mongoose.Schema({
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
    }
  ],
}, {timestamps: true});

const ConvModel = mongoose.model('conversation', ConvSchema);
module.exports = ConvModel;