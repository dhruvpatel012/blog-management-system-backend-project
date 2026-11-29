/**
 * Authentication controller.
 * Manages user registration, credential verification, and cookie lifecycle.
 */
const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "../data/users.json");

/**
 * Reads and parses all persisted user records from disk.
 * @returns {Array<{id: number, name: string, email: string, password: string}>}
 */
const getUsers = () => {
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
};

/**
 * Overwrites the JSON store with the updated user list (4-space formatted for readability).
 * @param {Array<Object>} users
 */
const saveUsers = (users) => {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 4));
};

/** Renders the user registration form. */
const signupPage = (req, res) => {
    res.render("auth/signup");
};

/**
 * Registers a new user after enforcing email uniqueness.
 * Passwords are stored in plain text here for learning simplicity; hash with bcrypt/argon2 in production.
 */
const signup = (req, res) => {
    const { name, email, password } = req.body;
    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.send("Email already registered. <a href='/signup'>Go Back</a>");
    }

    // Derive the next ID from the last record rather than array length so deletions never cause ID collisions.
    const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        password
    };

    users.push(newUser);
    saveUsers(users);

    res.redirect("/signin");
};

/** Renders the sign-in form. */
const signinPage = (req, res) => {
    res.render("auth/signin");
};

/**
 * Verifies credentials and issues an auth cookie on success.
 */
const signin = (req, res) => {
    const { email, password } = req.body;
    const users = getUsers();

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (!user) {
        return res.send("Invalid email or password. <a href='/signin'>Try Again</a>");
    }

    res.cookie("userId", String(user.id), {
        httpOnly: true,
        sameSite: "lax"
    });

    res.redirect("/dashboard");
};

/** Clears the session cookie and returns the user to the sign-in screen. */
const logout = (req, res) => {
    res.clearCookie("userId");
    res.redirect("/signin");
};

module.exports = {
    signupPage,
    signup,
    signinPage,
    signin,
    logout
};