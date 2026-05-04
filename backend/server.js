const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ================= DATABASE =================
mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ================= SCHEMA =================
const userSchema = new mongoose.Schema({
  name: String,
  projects: [
    {
      title: String,
      link: String,
      image: String
    }
  ]
});

const User = mongoose.model("User", userSchema);

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ================= SAVE PROFILE =================
app.post("/api/profile", upload.single("image"), async (req, res) => {
  try {
    const { name, title, link } = req.body;

    let user = await User.findOne({
      name: new RegExp("^" + name + "$", "i") // case-insensitive
    });

    const newProject = {
      title,
      link,
      image: req.file ? req.file.filename : ""
    };

    if (user) {
      // ✅ FIX: ensure projects array exists
      if (!user.projects) {
        user.projects = [];
      }

      user.projects.push(newProject);
      await user.save();
    } else {
      user = new User({
        name,
        projects: [newProject]
      });

      await user.save();
    }

    res.json({ message: "Saved successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ================= GET PROFILE =================
app.get("/api/profile/:name", async (req, res) => {
  try {
    const user = await User.findOne({
      name: new RegExp("^" + req.params.name + "$", "i")
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= DELETE PROJECT =================
app.post("/api/delete", async (req, res) => {
  try {
    const { name, index } = req.body;

    const user = await User.findOne({
      name: new RegExp("^" + name + "$", "i")
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.projects.splice(index, 1);
    await user.save();

    res.json({ message: "Project deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});