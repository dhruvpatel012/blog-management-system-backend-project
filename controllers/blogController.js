/**
 * Blog CRUD controller.
 * Handles listing, creation, editing, and deletion backed by a local JSON file.
 */
const fs = require("fs");
const path = require("path");

const blogsFile = path.join(__dirname, "../data/blogs.json");

/**
 * Reads and parses all blog entries from disk.
 * @returns {Array<{id: number, title: string, author: string, category: string, content: string, createdAt: string}>}
 */
const getBlogs = () => {
    const data = fs.readFileSync(blogsFile, "utf-8");
    return JSON.parse(data);
};

/**
 * Persists the full blog collection back to disk.
 * @param {Array<Object>} blogs
 */
const saveBlogs = (blogs) => {
    fs.writeFileSync(blogsFile, JSON.stringify(blogs, null, 4));
};

/** Renders the blog management table with all stored posts. */
const blogList = (req, res) => {
    const blogs = getBlogs();
    res.render("blogs/list", { blogs });
};

/** Renders the empty blog creation form. */
const addBlogPage = (req, res) => {
    res.render("blogs/add");
};

/** Creates a new blog post with a monotonic ID and server-assigned creation date. */
const addBlog = (req, res) => {
    const { title, author, category, content } = req.body;
    const blogs = getBlogs();

    // Use lastId + 1 instead of length + 1 so deleting earlier posts does not duplicate IDs.
    const newBlog = {
        id: blogs.length > 0 ? blogs[blogs.length - 1].id + 1 : 1,
        title,
        author,
        category,
        content,
        createdAt: new Date().toLocaleDateString()
    };

    blogs.push(newBlog);
    saveBlogs(blogs);

    res.redirect("/blogs");
};

/** Looks up a post by `:id` and renders the pre-filled edit form, or 404 if missing. */
const editBlogPage = (req, res) => {
    // Non-numeric route params coerce to NaN and safely fail the strict equality check below.
    const id = Number(req.params.id);
    const blogs = getBlogs();

    const blog = blogs.find(blog => blog.id === id);

    if (!blog) {
        return res.status(404).send("Blog not found.");
    }

    res.render("blogs/edit", { blog });
};

/** Updates editable blog fields while preserving immutable metadata like `id` and `createdAt`. */
const updateBlog = (req, res) => {
    const id = Number(req.params.id);
    const { title, author, category, content } = req.body;
    const blogs = getBlogs();

    const blogIndex = blogs.findIndex(blog => blog.id === id);

    if (blogIndex === -1) {
        return res.status(404).send("Blog not found.");
    }

    // Spread existing record first so fields not submitted by the form (e.g., createdAt) stay intact.
    blogs[blogIndex] = {
        ...blogs[blogIndex],
        title,
        author,
        category,
        content
    };

    saveBlogs(blogs);
    res.redirect("/blogs");
};

/** Removes a blog post by `:id` after verifying it exists, or returns 404. */
const deleteBlog = (req, res) => {
    const id = Number(req.params.id);
    const blogs = getBlogs();

    const blogExists = blogs.some(blog => blog.id === id);

    if (!blogExists) {
        return res.status(404).send("Blog not found.");
    }

    const updatedBlogs = blogs.filter(blog => blog.id !== id);

    saveBlogs(updatedBlogs);
    res.redirect("/blogs");
};

module.exports = {
    blogList,
    addBlogPage,
    addBlog,
    editBlogPage,
    updateBlog,
    deleteBlog
};