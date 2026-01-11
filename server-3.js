const express = require("express")
const app = express()

const nameDB = "Junaid"
const passDB = 12345

// ==============================
// BODY PARSERS
// ==============================

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ==============================
// STATIC FILES
// ==============================

app.use(express.static("view"))

// ==============================
// LOGIN ROUTE
// ==============================

app.post("/login", Validation, (req, res) => {
  // ✅ MUST respond on success
  res.redirect("/home.html")
})

// ==============================
// VALIDATION MIDDLEWARE
// ==============================

function Validation(req, res, next) {
  const { name, password } = req.body

  if (name === nameDB && Number(password) === passDB) {
    next() // allow request
  } else {
    // ❗ correct status code
    return res.status(401).send("Not Authorized")
  }
}

// ==============================
// SERVER
// ==============================

const PORT = process.env.PORT || 3002

app.listen(PORT, () => {
  console.log(`Port is Running ${PORT}`)
})
