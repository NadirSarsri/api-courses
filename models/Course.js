const mongoose = require("mongoose");
const Joi = require("joi");

const courseSchema = new mongoose.Schema({
  author: String,
  price: Number,
  name: String,
  tags: [String],
  isPublished: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
});

const Course = mongoose.model("Course", courseSchema);

function validateCourse(data) {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    price: Joi.number().min(0),
    isPublished: Joi.boolean(),
    author: Joi.string().min(2).required(),
    tags: Joi.array().items(Joi.string()),
  }).unknown(true);
  return schema.validate(data);
}

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

exports.Course = Course;
exports.validate = validateCourse;
exports.isValidId = isValidId;
