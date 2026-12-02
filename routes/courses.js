const express = require("express");
const { validate, Course, isValidId } = require("../models/Course");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// creation d'une route
const router = express.Router();

// get All Courses

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({});
    return res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ code: 500, message: err.message });
  }
});
// get Course by Id
router.get("/:id", async (req, res) => {
  // extraire l'id
  try {
    const id = req.params.id;
    // chercher le cours avec l'id
    if (!isValidId(id))
      return res
        .status(300)
        .json({ code: 300, message: `${id} is not a valid ID format` });
    const course = await Course.findById(id);
    if (!course) {
      return res
        .status(404)
        .json({ code: 404, message: `Not Found Course with given ID: ${id}` });
    }
    // renvoyer le cours
    return res.status(200).json(course);
  } catch (err) {
    return res.status(500).json({ code: 500, message: err.message });
  }
});
// creer une ressource
router.post("/", auth, async (req, res) => {
  // 1 verifier les donnees
  // 2 ajouter la ressource
  // 3 retourner la ressource
  const result = validate(req.body);
  const { error } = result;
  if (error)
    return res
      .status(300)
      .json({ code: 300, message: error.details[0].message });
  try {
    const course = new Course(req.body);
    await course.save();
    return res.status(200).send(course);
  } catch (err) {
    return res.status(500).json({ code: 500, message: err.message });
  }
});

router.put("/:id", [auth, admin], async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id))
    return res
      .status(300)
      .json({ code: 300, message: `${id} is not a valid ID format` });
  let course = await Course.findById(id);
  if (!course)
    return res
      .status(404)
      .json({ code: 404, message: `Not Found Course With given ID: ${id}` });
  const { error } = validate(Object.assign(course, req.body));
  if (error)
    return res
      .status(300)
      .json({ code: 300, message: error.details[0].message });
  course = await Course.findByIdAndUpdate(id, req.body, { new: true });
  return res.send(course);
});

router.delete("/:id", [auth, admin], async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id))
    return res
      .status(300)
      .json({ code: 300, message: `${id} is not a valid ID format` });
  try {
    const course = await Course.findByIdAndDelete(id);
    if (!course)
      return res
        .status(404)
        .json({ code: 404, message: `Not Found Course with given ID: ${id}` });
    return res.send(course);
  } catch (err) {
    return res.status(500).json({ code: 500, message: err.message });
  }
});

module.exports = router;
