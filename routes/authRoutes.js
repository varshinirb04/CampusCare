const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const usersFilePath = path.join(__dirname, "../data/users.json");

function readUsers() {
  const usersData = fs.readFileSync(usersFilePath, "utf8");
  return JSON.parse(usersData);
}

function saveUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

router.post("/login", function (req, res) {
  try {
    const { role, email, password } = req.body;

    if (role === "student") {
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required."
        });
      }

      const users = readUsers();
      const student = users.find(function (user) {
        return (
          user.role === "student" &&
          user.email === email &&
          user.password === password
        );
      });

      if (!student) {
        return res.status(401).json({
          success: false,
          message: "Invalid student email or password."
        });
      }

      return res.json({
        success: true,
        role: "student",
        name: student.name,
        email: student.email,
        redirect: "/student.html"
      });
    }

    if (role === "admin") {
      const users = readUsers();

      const admin = users.find(function (user) {
        return (
          user.role === "admin" &&
          user.email === email &&
          user.password === password
        );
      });

      if (!admin) {
        return res.status(401).json({
          success: false,
          message: "Invalid admin email or password."
        });
      }

      return res.json({
        success: true,
        role: "admin",
        redirect: "/admin.html"
      });
    }

    return res.status(400).json({
      success: false,
      message: "Invalid role."
    });

  } catch (error) {
    console.error("Login route error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error. Check users.json or route file."
    });
  }
});

router.post("/register", function (req, res) {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All registration fields are required."
      });
    }

    if (!/^[A-Za-z ]{3,}$/.test(name)) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 3 characters and use only letters/spaces."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters."
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match."
      });
    }

    const users = readUsers();
    const existingUser = users.find(function (user) {
      return user.email === email;
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    users.push({
      role: "student",
      name,
      email,
      password
    });

    saveUsers(users);

    return res.json({
      success: true,
      role: "student",
      name,
      email,
      redirect: "/student.html"
    });
  } catch (error) {
    console.error("Register route error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error. Could not register student."
    });
  }
});

module.exports = router;
