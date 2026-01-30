const router = require("express").Router();
const path = require("path");

router.get("/", (req, res) => {
  res.download(
    path.join(__dirname, "../resume/Om_Shankar_Mishra_Resume.pdf")
  );
});

module.exports = router;
