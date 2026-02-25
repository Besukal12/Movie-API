const express = require("express");
const {
  getAllMovie,
  getSingleMovie,
  addNewMovie,
  updateMovie,
  deleteMovie,
} = require("../controller/movie-control.js");

const router = express.Router();

router.get("/get", getAllMovie);
router.get("/get/:id", getSingleMovie);
router.post("/add", addNewMovie);
router.put("/update/:id", updateMovie);
router.delete("/delete/:id", deleteMovie);

module.exports = router;
