const Movies = require("../models/movie.js");

const getAllMovie = async (req, res) => {
  try {
    const allMovies = await Movies.find();

    if (allMovies.length === 0) {
      return res.status(404).json({
        success: false,
        message: "There is no movie found! 🔍❌",
      });
    }

    res.status(200).json({
      success: true,
      message: "Here is all movies! 🎉🎉🎉",
      data: allMovies,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on server!",
    });
  }
};

const getSingleMovie = async (req, res) => {
  try {
    const movieId = req.params.id;
    const singleMovie = await Movies.findById(movieId);

    if (!singleMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found! 🔍❌",
      });
    }

    res.status(200).json({
      success: true,
      message: "Here the movie! 🎉🎉🎉",
      data: singleMovie,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on server!",
    });
  }
};

const addNewMovie = async (req, res) => {
  try {
    const movieFormData = req.body;
    const newlyAddedMovie = await Movies.create(movieFormData);

    if (!newlyAddedMovie) {
      return res.status(500).json({
        success: false,
        message: "There is server error occured please try again! 🔄🔄🔄",
      });
    }

    res.status(201).json({
      success: true,
      message: "Movie added successfully! 🎉🎉🎉",
      data: newlyAddedMovie,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on server!",
    });
  }
};

const updateMovie = async (req, res) => {
  try {
    const newUpdatedMovieForm = req.body;
    const movieId = req.params.id;
    const updatedMovie = await Movies.findByIdAndUpdate(
      movieId,
      newUpdatedMovieForm,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found! 🔍❌",
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully! 🎉🎉🎉",
      data: updatedMovie,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on server!",
    });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movieId = req.params.id;
    const deletedMovie = await Movies.findByIdAndDelete(movieId);

    if (!deletedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found! 🔍❌",
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted succesfully movie! 🎉🎉🎉",
      data: deletedMovie,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong on server!",
    });
  }
};

module.exports = {
  getAllMovie,
  getSingleMovie,
  addNewMovie,
  updateMovie,
  deleteMovie,
};
