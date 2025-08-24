const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // default XAMPP username
  password: '',       // default XAMPP password is empty
  database: 'user_form'
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// Handle form submission
app.post('/submit', (req, res) => {
  const { name, email } = req.body;
  const sql = "INSERT INTO submissions (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) throw err;
    res.send("Data submitted successfully!");
  });
});

// API to get data (used by view.html)
app.get('/api/view', (req, res) => {
  const sql = "SELECT * FROM submissions";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Serve view.html when visiting /view
app.get('/view', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'view.html'));
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
