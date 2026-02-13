const express = require("express");
const mysql = require("mysql2");

const app = express();

const connection = mysql.createConnection({
  host: "localhost",
  user: "nextjs_user",
  password: "Hikari1220",
  database: "list_app",
});

app.set("view engine", "ejs");

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the MySQL database.");
});

app.get("/", (req, res) => {
  console.log("Root URL accessed");
  connection.query("SELECT * FROM users", (err, results) => {
    console.log(results);
    res.render("hello.ejs", { users: results });
  });
});

app.listen(3000);
