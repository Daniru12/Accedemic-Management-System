const express = require("express");
const { register, login } = require("../controllers/authController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/student", protect, authorizeRoles("Student"), (req, res) =>
  res.json({ message: "Welcome Student" })
);
router.get("/teacher", protect, authorizeRoles("Teacher"), (req, res) =>
  res.json({ message: "Welcome Teacher" })
);
router.get("/admin", protect, authorizeRoles("Admin"), (req, res) =>
  res.json({ message: "Welcome Admin" })
);

module.exports = router;
