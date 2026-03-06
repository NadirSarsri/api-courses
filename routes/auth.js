const express = require("express");
const Joi = require("joi");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("config");
const router = express.Router();
const { User } = require("../models/User");

router.post("/", async (req, res) => {
  const { error } = validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(400).send("Email or Password Invalid");

  const validPassord = await bcrypt.compare(req.body.password, user.password);
  if (!validPassord) return res.status(400).send("Email or Password Invalid");
  const token = jwt.sign(
    { _id: user._id, name: user.name, email: user.email },
    config.get("secretKey"),
  );
  return res.send(token);
});

function validate(data) {
  const schema = Joi.object({
    email: Joi.string().min(5).max(255).email().required(),
    password: Joi.string().min(5).max(255).required(),
  }).unknown(true);
  return schema.validate(data);
}

module.exports = router;
