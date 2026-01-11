// ==============================
// IMPORTING REQUIRED MODULES
// ==============================

// Import Express framework
const express = require('express')

// Create Express application instance
const app = express()

// Load environment variables from .env file
require("dotenv").config()

// Node.js core module for handling file paths
const path = require("path")


// ==============================
// ROUTE: SEND JSON RESPONSE
// ==============================

app.get("/json", (req, res) => {
    // Sends JSON response and sets Content-Type: application/json
    res.json("<h1> HELLO JSON </h1>")
})


// ==============================
// MIDDLEWARE: SERVE STATIC FILES
// ==============================

// Serves static files (HTML, CSS, JS, images) from "view" folder
// Example: /home.html, /style.css
app.use(express.static("view"))


// ==============================
// ROUTE: HOME PAGE
// ==============================

app.get("/", (req, res) => {
    // Sends HTML string as response
    res.send("<h1>Home</h1>")
})


// ==============================
// ROUTE: CONTACT PAGE
// ==============================

app.get("/contact", (req, res) => {
    // Sends Contact page HTML
    res.send("<h1>Contact</h1>")
})


// ==============================
// ROUTE: SEND HTML FILE
// ==============================

app.get("/home", (req, res) => {
    // Sends home.html file to client
    // Express internally reads & streams the file
    res.sendFile(__dirname + "/view" + "/home.html")
})


// ==============================
// MIDDLEWARE: 404 NOT FOUND HANDLER
// ==============================

// Executes when no route matches
app.use((req, res) => {
    // Sends 404 status code with error page
    res.status(404).send("<h1>404 Page Not Found</h1>")
})


// ==============================
// SERVER CONFIGURATION
// ==============================

// Use PORT from environment or fallback to 3002
const PORT = process.env.PORT || 3002

// Start Express server
app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`)
})
