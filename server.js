const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const cors = require("cors");
const app = express();
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud_task"
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/index.html", (req, res) => {
    res.redirect("/");
});

app.get("/Script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "Script.js"));
});

app.get("/users.html", (req, res) => {
    res.sendFile(path.join(__dirname, "users.html"));
});

app.get("/users", (req, res) => {
    const sql = "SELECT `FIRSTName` AS firstname, `LASTNAME` AS lastname, `emailID` AS email FROM users";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error retrieving users:", err);
            return res.status(500).json({ message: "Could not retrieve users" });
        }

        res.status(200).json(results);
    });
});

app.post("/register", (req, res) => {
    const { firstname, lastname, email, password } = req.body || {};
    const values = [firstname, lastname, email, password];

    if (values.some(value => typeof value !== "string" || value.trim() === "")) {
        return res.status(400).json({ message: "Please provide all user details" });
    }

    const sql = "INSERT INTO users (FIRSTName, LASTNAME, emailID, password) VALUES (?, ?, ?, ?)";
    db.query(sql, [firstname.trim(), lastname.trim(), email.trim(), password], err => {
        if (err) {
            console.error("Error registering user:", err);
            return res.status(500).json({ message: "Could not register user" });
        }

        res.status(201).json({ message: "User registered successfully" });
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Request body must be valid JSON" });
    }

    next(err);
});

db.connect(err => {
    if (err) {
        console.error("Connection to MySQL database failed:", err);
        throw err;
    }

    console.log("Connected to MySQL database");
    app.listen(3000, () => {
        console.log("Server is running at http://localhost:3000");
    });
});
