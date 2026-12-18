
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function updateAdmin() {
    const {
        MONGO_URI,
        ADMIN_CURRENT_EMAIL,
        ADMIN_NAME,
        ADMIN_EMAIL,
        ADMIN_PASSWORD
    } = process.env;

    if (!MONGO_URI || !ADMIN_CURRENT_EMAIL || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
        throw new Error("Please configure all admin variables in .env");
    }

    if (ADMIN_PASSWORD.length < 12) {
        throw new Error("Password must be at least 12 characters.");
    }

    if (Buffer.byteLength(ADMIN_PASSWORD, "utf8") > 72) {
        throw new Error("Password must not exceed 72 UTF-8 bytes.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ADMIN_EMAIL)) {
        throw new Error("Enter a valid new email address.");
    }

    await mongoose.connect(MONGO_URI);

    const currentEmail = ADMIN_CURRENT_EMAIL.trim().toLowerCase();
    const newEmail = ADMIN_EMAIL.trim().toLowerCase();

    const admin = await Admin.findOne({ email: currentEmail });

    if (!admin) {
        throw new Error("Existing admin account not found.");
    }

    if (currentEmail !== newEmail) {
        const duplicate = await Admin.findOne({ email: newEmail });

        if (duplicate) {
            throw new Error("The new email is already in use.");
        }
    }

    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

    await Admin.updateOne(
        { _id: admin._id },
        {
            $set: {
                name: ADMIN_NAME.trim(),
                email: newEmail,
                password: passwordHash
            },
            $inc: {
                tokenVersion: 1
            }
        }
    );

    console.log("Admin email and password updated successfully.");
}

updateAdmin()
    .catch((error) => {
        console.error("Admin update failed:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
