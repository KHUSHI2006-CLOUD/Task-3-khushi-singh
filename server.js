const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

// CORS configuration
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.get("/", (req, res) => {
  res.send("Backend Working");
});

app.use(
  "/books",
  require("./routes/bookRoutes")
);

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});