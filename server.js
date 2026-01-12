const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
app.use(express.json());

// DB Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// Check DB
db.connect(err => {
  if (err) {
    console.error("DB Error:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


app.get("/styles", (req, res) => {
  const sql = "SELECT * FROM Style";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ error: "Failed to fetch styles" });
    } else {
      res.json(result);
    }
  });
});


app.post("/addstyle", (req, res) => {
  const { Style_name, Style_pic } = req.body;

  const sql = "INSERT INTO Style (Style_name, Style_pic) VALUES (?, ?)";

  db.query(sql, [Style_name, Style_pic], err => {
    if (err) {
      res.status(500).json({ error: "Failed to add style" });
    } else {
      res.json({ message: "Style added successfully" });
    }
  });
});


app.put("/updatestyle/:id", (req, res) => {
  const { id } = req.params;
  const { Style_name, Style_pic } = req.body;

  const sql =
    "UPDATE Style SET Style_name = ?, Style_pic = ? WHERE id = ?";

  db.query(sql, [Style_name, Style_pic, id], err => {
    if (err) {
      res.status(500).json({ error: "Failed to update style" });
    } else {
      res.json({ message: "Style updated successfully" });
    }
  });
});


app.delete("/deletestyle/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM Style WHERE id = ?";

  db.query(sql, [id], err => {
    if (err) {
      res.status(500).json({ error: "Failed to delete style" });
    } else {
      res.json({ message: "Style deleted successfully" });
    }
  });
});
