module.exports = function (req, res, next) {
  const isAdmin = req.user.isAdmin;
  if (!isAdmin)
    return res
      .status(403)
      .json({ code: 403, message: "You are not allowed to do this opertaion" });
  next();
};
