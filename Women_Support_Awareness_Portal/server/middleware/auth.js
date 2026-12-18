const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");

module.exports = async function requireAdmin(req, res, next) {
    const authorization = req.get("Authorization");
    const match = authorization && authorization.match(/^Bearer\s+(.+)$/i);

    if (!match) {
        return res.status(401).json({ message: "Authentication required." });
    }

    try {
        const payload = jwt.verify(match[1], process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });

        if (
            typeof payload !== "object" ||
            typeof payload.sub !== "string" ||
            payload.role !== "admin"
        ) {
            return res.status(401).json({ message: "Invalid or expired token." });
        }

        const admin = await Admin.findById(payload.sub).select("role tokenVersion");
        if (
            !admin ||
            admin.role !== "admin" ||
            admin.tokenVersion !== payload.tokenVersion
        ) {
            return res.status(401).json({ message: "Invalid or expired token." });
        }

        req.admin = { id: admin.id, role: admin.role };
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof mongoose.Error.CastError) {
            return res.status(401).json({ message: "Invalid or expired token." });
        }
        return next(error);
    }
};
