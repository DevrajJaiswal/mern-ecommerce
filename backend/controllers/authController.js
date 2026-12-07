import User from "../models/User.js";
import bcrypt from "bcryptjs";
import validator from "validator";

export const signupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const { isValid, message } = validateUserInput(name, email, password);

        if (!isValid) {
            return res.status(400).json({ message });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({ message: "User created successfully", user: { id: newUser._id, name: newUser.name, email: newUser.email } });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

function validateUserInput(name, email, password) {
    if (!name || !email || !password) {
        return { isValid: false, message: "Please provide all required fields" };
    }

    if (name.length < 3) {
        return { isValid: false, message: "Name must be at least 3 characters long" };
    }

    if (!validator.isEmail(email)) {
        return { isValid: false, message: "Please enter a valid email address" };
    }

    if (password.length < 6) {
        return { isValid: false, message: "Password must be at least 6 characters long" };
    }

    return { isValid: true, message: null };
}