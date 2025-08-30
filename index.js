const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection (Compass)
mongoose.connect("mongodb://127.0.0.1:27017/todoApp")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Schema + Model
const TodoSchema = new mongoose.Schema({
  task: { type: String, required: true }
});

const Todo = mongoose.model("Todo", TodoSchema);

// Add Todo API
app.post("/add", async (req, res) => {
  try {
    const { task } = req.body;
    const newTodo = new Todo({ task });
    await newTodo.save();
    res.json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
