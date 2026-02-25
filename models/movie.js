const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Movie title is required"],
    maxlength: [150, "Movie title is cannot be more than 150"],
    trim: true,
  },
  director: {
    type: String,
    required: [true, "Director name is required"],
    maxlength: [100, "Director name is cannot be more than 100"],
    trim: true,
  },
  relese_year: {
    type: number,
    required: [true, "Release year of the movie is required"],
    min: 1900,
    max: [new Date().getFullYear(), "Release year cannot be in future"],
    trim: true,
  },
  gener: {
    type: String,
    required: [true, "Movie gener is required"],
    maxlength: [80, "Movie gener is cannot be more than 80"],
    trim: true,
  },
  rating: {
    type: number,
    min: 0,
    max: [10, "Rating cannot be morethan 10"],
    trim: true,
  },
  created_At: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Movies", movieSchema);
