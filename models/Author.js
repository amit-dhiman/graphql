const mongoose = require("mongoose");

const authorSch = new mongoose.Schema({
  name: String,
});

module.exports = mongoose.model("Author", authorSch);
