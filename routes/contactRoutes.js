const router = require("express").Router();
const Contact = require("../models/Contact");
const auth = require("../middleware/auth");

router.post("/", async (req, res) => {
  await Contact.create(req.body);
  res.send("Message saved");
});

router.get("/", auth, async (req, res) => {
  const messages = await Contact.find().sort({ date: -1 });
  res.json(messages);
});

module.exports = router;
