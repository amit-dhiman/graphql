const mongoose = require("mongoose");

const bookSc = new mongoose.Schema({
  title: String,
  authorId:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Author"
  }
});

module.exports = mongoose.model("Book", bookSc);
