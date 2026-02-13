const express = require("express");
const mysql = require("mysql2");
const app = express();

app.set("view engine", "ejs");

const connection = mysql.createConnection({
  host: "localhost",
  user: "nextjs_user",
  password: "Hikari1220",
  database: "list_app",
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the MySQL database.");
});

app.get("/", (req, res) => {
  connection.query("SELECT * FROM users", (err, results) => {
    res.render("hello", { users: results });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
