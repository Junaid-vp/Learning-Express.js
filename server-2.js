// ==============================
// IMPORTING REQUIRED MODULES
// ==============================

// Import Express framework  
const express = require('express')

// Create Express application instance
const app = express()

// Load environment variables from .env file
require("dotenv").config()



// ==============================
// ROUTE WITH MULTIPLE MIDDLEWARES
// ==============================

// Request flow order:
// 1.GLOBAL MIDDLEWARE
// 2. Token middleware
// 3. Validation middleware
// 4. Route handler (Home)



// ==============================
// MIDDLEWARE: GLOBAL 
// ==============================

app.use((req,res,next)=>{
 console.log(new Date().toLocaleString()
);
 next()
})


app.get(
  "/",
  Token,          // Middleware 2
  Validation,     // Middleware 3
  (req, res) => { // Final route handler
    console.log("Successfully Logged")
    res.send("<h1>Home</h1>")
  }
)


// ==============================
// MIDDLEWARE: TOKEN CREATION
// ==============================

function Token(req, res, next) {
  // Simulating token creation
  console.log("Token is Created..")

  // Attaching token to request object
  req.token = true

  // Pass control to next middleware
  next()
}


// ==============================
// MIDDLEWARE: TOKEN VALIDATION
// ==============================

function Validation(req, res, next) {

  // Check if token exists
  if (req.token) {
    console.log("Navigate to Home")

    // Token valid → move to next handler
    next()
    return
  }

  // Token invalid → stop request here
  console.log("Token No")
  res.send("NO TOKEN")
}


// ==============================
// SERVER CONFIGURATION
// ==============================

const PORT = process.env.PORT || 3002

// Start server
app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`)
})
