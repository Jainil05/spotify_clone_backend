const mongoose = require("mongoose");

const music_schema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    unique: true,
    required: true,
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
});

const music_model = mongoose.model("music", music_schema);

module.exports = music_model;
