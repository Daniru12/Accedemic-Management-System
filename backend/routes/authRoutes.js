const express = require("express");
const router = express.Router();
const { register, login, getAllUsers, getAllStudents } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected route
router.get("/users", auth, getAllUsers);
router.get("/students", auth, getAllStudents);

module.exports = router; 