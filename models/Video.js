const mongoose = require("mongoose");

const VideoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  url: String
});

module.exports = mongoose.model("Video", VideoSchema);
