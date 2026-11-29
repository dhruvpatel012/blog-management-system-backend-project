/**
 * Authentication routes mounted at `/` in app.js.
 * Publicly accessible so unauthenticated users can sign up, sign in, or clear their cookie.
 */
const express = require("express");
const router = express.Router();

const {
    signupPage,
    signup,
    signinPage,
    signin,
    logout
} = require("../controllers/authController");

router.get("/signup", signupPage);
router.post("/signup", signup);

router.get("/signin", signinPage);
router.post("/signin", signin);

router.get("/logout", logout);

module.exports = router;