const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controller");

router.get("/signup", auth.signupPage);
router.post("/signup", auth.signup);

router.get("/login", auth.loginPage);
router.post("/login", auth.login);

router.get("/", (req, res) => {
  res.render("home"); // or res.send("Home")
});

module.exports = router;