const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb");

// Schema
const StudentSchema = new mongoose.Schema({
  name: String,
  rollno: Number,
  department: String,
});

const Student = mongoose.model("Student", StudentSchema);

// CREATE
app.post("/student", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send(student);
});

// READ ALL
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.send(students);
});

// READ ONE
app.get("/student/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.send(student);
});

// UPDATE
app.put("/student/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(student);
});

// DELETE
app.delete("/student/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted Successfully");
});

// SERVER START
app.listen(5000, () => {
  console.log("Server running on port 5000");
});