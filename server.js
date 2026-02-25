require("dotenv").config;
const express = require("express");
const connectToDB = require("./database/db.js");
const routes = require("./routes/movie-routes.js");

const app = express();
const port = process.env.PORT || 5000;

connectToDB();

app.use(express.json());

app.use("/api/movie", routes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
