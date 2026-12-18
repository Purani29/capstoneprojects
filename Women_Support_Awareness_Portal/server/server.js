require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const rateLimit = require("express-rate-limit");

const Admin = require("./models/Admin");
const requireAdmin = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

if (!MONGO_URI) {
    throw new Error("MONGO_URI must be configured in the environment.");
}

if (!JWT_SECRET || JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters.");
}

app.use(cors({
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
}));
app.use(express.json({ limit: "100kb" }));

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ]
    },
    description: {
        type: String,
        required: true,
        minlength: 20,
        trim: true
    },
    contactNumber: {
        type: String,
        default: "",
        trim: true
    },
    websiteLink: {
        type: String,
        default: "",
        trim: true
    },
    dateAdded: {
        type: Date,
        default: Date.now
    }
});

const Resource = mongoose.model("Resource", resourceSchema);

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many login attempts. Try again later." }
});

function isValidWebsite(url) {
    if (!url) return true;
    if (typeof url !== "string") return false;

    try {
        const parsedUrl = new URL(url);
        return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
    } catch {
        return false;
    }
}

function validateResource(body) {
    const {
        title,
        category,
        description,
        contactNumber,
        websiteLink
    } = body || {};

    if (
        typeof title !== "string" ||
        !title.trim() ||
        title.trim().length > 200 ||
        typeof category !== "string" ||
        !category.trim() ||
        typeof description !== "string" ||
        description.trim().length < 20 ||
        description.trim().length > 10000
    ) {
        return "Enter a title, category and description of at least 20 characters.";
    }

    if (
        ["Helplines", "Support Organizations"].includes(category) &&
        (typeof contactNumber !== "string" || !contactNumber.trim())
    ) {
        return "Contact number is required for this category.";
    }

    if (contactNumber !== undefined && typeof contactNumber !== "string") {
        return "Contact number must be text.";
    }

    if (websiteLink !== undefined && typeof websiteLink !== "string") {
        return "Website URL must be text.";
    }

    if (!isValidWebsite(websiteLink)) {
        return "Please enter a valid HTTP or HTTPS website URL.";
    }

    return null;
}

function resourceFields(body) {
    return {
        title: body.title.trim(),
        category: body.category,
        description: body.description.trim(),
        contactNumber: (body.contactNumber || "").trim(),
        websiteLink: (body.websiteLink || "").trim()
    };
}

app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal API is running!");
});

app.post("/admin/login", loginLimiter, async (req, res) => {
    const { email, password } = req.body || {};
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() })
        .select("+password");
    const passwordMatches = admin
        ? await bcrypt.compare(password, admin.password)
        : false;

    if (!admin || !passwordMatches || admin.role !== "admin") {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
        {
            role: admin.role,
            tokenVersion: admin.tokenVersion
        },
        JWT_SECRET,
        {
            subject: admin.id,
            expiresIn: "1h",
            algorithm: "HS256"
        }
    );

    return res.status(200).json({
        message: "Login successful.",
        token,
        admin: {
            name: admin.name,
            email: admin.email,
            role: admin.role
        }
    });
});

app.post("/admin/logout", requireAdmin, async (req, res) => {
    await Admin.updateOne({ _id: req.admin.id }, { $inc: { tokenVersion: 1 } });
    return res.status(200).json({ message: "Logout successful." });
});

app.get("/resources", async (req, res) => {
    const resources = await Resource.find().sort({ dateAdded: -1 });
    return res.status(200).json(resources);
});

app.get("/resources/category/:category", async (req, res) => {
    const resources = await Resource.find({ category: req.params.category });
    return res.status(200).json(resources);
});

app.get("/resources/search/:title", async (req, res) => {
    const title = req.params.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const resources = await Resource.find({
        title: { $regex: title, $options: "i" }
    });
    return res.status(200).json(resources);
});

app.get("/resources/:id", async (req, res) => {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
        return res.status(404).json({ message: "Resource not found." });
    }
    return res.status(200).json(resource);
});

app.post("/resources", requireAdmin, async (req, res) => {
    const validationError = validateResource(req.body);
    if (validationError) {
        return res.status(400).json({ message: validationError });
    }

    const resource = await Resource.create(resourceFields(req.body));
    return res.status(201).json({
        message: "Resource added successfully.",
        resource
    });
});

async function updateResource(req, res) {
    const validationError = validateResource(req.body);
    if (validationError) {
        return res.status(400).json({ message: validationError });
    }

    const resource = await Resource.findByIdAndUpdate(
        req.params.id,
        resourceFields(req.body),
        { new: true, runValidators: true }
    );

    if (!resource) {
        return res.status(404).json({ message: "Resource not found." });
    }

    return res.status(200).json({
        message: "Resource updated successfully.",
        resource
    });
}

app.put("/resources/:id", requireAdmin, updateResource);
app.patch("/resources/:id", requireAdmin, updateResource);

app.delete("/resources/:id", requireAdmin, async (req, res) => {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
        return res.status(404).json({ message: "Resource not found." });
    }
    return res.status(200).json({ message: "Resource deleted successfully." });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({ message: "Request body is too large." });
    }

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({ message: "Invalid JSON request body." });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: "Invalid request data." });
    }

    if (error.code === 11000) {
        return res.status(409).json({ message: "An account with that email already exists." });
    }

    console.error("Request failed:", error.name || "UnknownError");
    return res.status(500).json({ message: "Internal server error." });
});

async function startServer() {
    try {
        await mongoose.connect(MONGO_URI);
        app.listen(PORT, () => {
            console.log(`Women Support and Awareness Portal running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to start server:", error.name || "UnknownError");
        process.exitCode = 1;
    }
}

startServer();
