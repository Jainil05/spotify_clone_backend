const mongoose = require("mongoose");

const albumschema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  music: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "music",
    },
  ],
});

const album_model= mongoose.model("album",albumschema);
module.exports = album_model