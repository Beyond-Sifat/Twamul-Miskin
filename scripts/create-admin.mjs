import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const [, , emailArg, password] = process.argv;
const email = emailArg?.trim().toLowerCase();

if (!email || !password) {
    console.error("Usage: npm run create-admin -- <email> '<password>'");
    process.exit(1);
}
if (password.length < 10) {
    console.error("Password must be at least 10 characters.");
    process.exit(1);
}
if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is missing in .env.local");
    process.exit(1);
}
await mongoose.connect(process.env.MONGODB_URI);

const admin = mongoose.connection.collection("admins");
if (await admin.findOne({ email })) {
    console.error("An admin with this email already exists.");
    await mongoose.disconnect();
    process.exit(1);
}
const passwordHashed = await bcrypt.hash(password, 12);
const now = new Date();
await admin.insertOne({email, passwordHashed, createdAt: now, updatedAt: now});

console.log(`Admin created: ${email}`);
await mongoose.disconnect();