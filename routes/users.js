const express = require("express");
const { User, validate } = require("../models/User");
const bcrypt = require("bcrypt");

const router = express.Router();

router.post("/", async (req, res) => {
  const { error } = validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  let user = await User.findOne({ email: req.body.email });
  if (user) return res.status(400).send("User Already Registered");

  const salt = await bcrypt.genSalt(10);
  const hahsedPassword = await bcrypt.hash(req.body.password, salt);
  user = new User({
    email: req.body.email,
    name: req.body.name,
    password: hahsedPassword,
  });
  await user.save();
  return res.send({ email: user.email, name: user.name, _id: user._id });
});

module.exports = router;
