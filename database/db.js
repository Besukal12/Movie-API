require("dotenv").config();
const mongoose = require("mongoose");
const connectionKey = process.env.MONGO_URL;

const connectToDB = async () => {
  try {
    mongoose.connect(connectionKey);
    console.log("Mongodb connected succesfully");
  } catch (error) {
    console.log("Monogodb is failrd to connect", error);
  }
};

module.exports = connectToDB;
