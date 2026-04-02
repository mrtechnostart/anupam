const express = require("express")
const { login, signup } = require("../controllers/controller")
const router = express.Router()

router.post("/login", login)
router.post("/signup", signup)

module.exports = {
    loginRouter: router
}