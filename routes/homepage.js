const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, (req, res) => {
  res.json({
    message: `Welcome ${req.username}`,
    userId: req.userId,
  });
});

module.exports = router;