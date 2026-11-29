/**
 * Application entry point.
*/
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Request middleware order matters: parsers and cookies must populate req before routes run.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", authRoutes);
app.use("/blogs", blogRoutes);

app.get("/dashboard", authMiddleware, (req, res) => {
    res.render("dashboard/index");
});

// Catch-all 404 handler must stay mounted after all valid routes.
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});