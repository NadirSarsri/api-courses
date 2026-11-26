const express = require("express");
const { User, validate } = require("../models/User");
const bcrypt = require("bcrypt");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  return res.send(user);
});

router.post("/", async (req, res) => {
  const { error } = validate(req.body);
  if (error)
    return res
      .status(400)
      .json({ code: 400, message: error.details[0].message });

  let user = await User.findOne({ email: req.body.email });
  if (user)
    return res
      .status(400)
      .json({ code: 400, message: "User Already Registered" });

  const salt = await bcrypt.genSalt(10);
  const hahsedPassword = await bcrypt.hash(req.body.password, salt);
  user = new User({
    email: req.body.email,
    name: req.body.name,
    password: hahsedPassword,
  });
  await user.save();
  const token = user.generateAuthToken();
  return res
    .header("x-auth-token", token)
    .send({ email: user.email, name: user.name, _id: user._id });
});

module.exports = router;
