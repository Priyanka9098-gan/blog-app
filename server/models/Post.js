const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title:     { type: String, required: true, minlength: 5, maxlength: 120 },
  imageURL:  { type: String },
  content:   { type: String, required: true, minlength: 50 },
  username:  { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', postSchema);