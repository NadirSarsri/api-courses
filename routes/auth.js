const express = require("express");
const Joi = require("joi");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("config");
const router = express.Router();
const { User } = require("../models/User");

router.post("/", async (req, res) => {
  const { error } = validate(req.body);
  if (error)
    return res
      .status(400)
      .json({ code: 400, message: error.details[0].message });

  const user = await User.findOne({ email: req.body.email });
  if (!user)
    return res
      .status(400)
      .json({ code: 400, message: "Email or Password Invalid" });

  const validPassord = await bcrypt.compare(req.body.password, user.password);
  if (!validPassord)
    return res
      .status(400)
      .json({ code: 400, message: "Email or Password Invalid" });
  const token = user.generateAuthToken();
  return res.json({ code: 200, token });
  // return res.status(200).send(token);
});

function validate(data) {
  const schema = Joi.object({
    email: Joi.string().min(5).max(255).email().required(),
    password: Joi.string().min(5).max(255).required(),
  }).unknown(true);
  return schema.validate(data);
}

module.exports = router;
