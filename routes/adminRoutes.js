const router = require("express").Router();
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

router.post("/login", async (req, res) => {
  const admin = await Admin.findOne(req.body);
  if (!admin) return res.status(401).send("Invalid credentials");

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
  res.json({ token });
});

module.exports = router;
