require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const contactsRouter = require("./routes/contacts");

const app = express();

app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGO_URI;

if (mongoURI) {
  mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then(() => console.log("MongoDB Database connection established."))
    .catch((err) => console.log("MongoDB Connection Error: ", err));
} else {
  console.log("No MONGO_URI provided! Please set it in Vercel settings.");
}

app.use("/api/contacts", contactsRouter);

app.get("/api", (req, res) => {
  res.json({ message: "Contact Manager API is running!" });
});

// Export the Express API for Vercel
module.exports = app;
