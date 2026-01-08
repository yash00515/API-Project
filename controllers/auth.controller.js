const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

exports.signupPage = (req, res) => {
  res.render("signup");
};

exports.loginPage = (req, res) => {
  res.render("login");
};

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  const hashPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashPassword
  });

  res.send("Signup Successful");
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send("Invalid Password");

  res.send("Login Successful");
};