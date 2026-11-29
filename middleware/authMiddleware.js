/**
 * Route guard for authenticated pages.
 * Relies on `cookie-parser` having populated `req.cookies` upstream.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
const authMiddleware = (req, res, next) => {
    const userId = req.cookies.userId;

    if (!userId) {
        return res.redirect("/signin");
    }

    next();
};

module.exports = authMiddleware;