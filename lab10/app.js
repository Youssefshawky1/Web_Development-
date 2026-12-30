const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

const userSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model("User", userSchema);
const PostsSchema = new mongoose.Schema({}, { strict: false });
const Post = mongoose.model("Post", PostsSchema);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the API" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: "Error creating user", error: error.message });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error getting users", error: error.message });
  }
});

app.post("/posts", async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: "Error creating post", error: error.message });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error getting posts", error: error.message });
  }
});

module.exports = app;
