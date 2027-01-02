import User from "../models/User.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'Jwt$trong$ecret';

export const signup = async (req, res) => {
    try {
        const { name, email, password, role = "admin" } = req.body;

        if (!name || !email || !password || !role) {
            return { isValid: false, message: "Please provide all required fields" };
        }

        const { isValid, message } = validateUserInput(email, password, name);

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
            password: hashedPassword,
            role
        });

        res.status(201).json({ message: "User created successfully", user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const { isValid, message } = validateUserInput(email, password, null);

        if (!isValid) {
            return res.status(400).json({ message });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ message: "Login successful", token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

function validateUserInput(email, password, name) {
    if (!validator.isEmail(email)) {
        return { isValid: false, message: "Please enter a valid email address" };
    }

    if (password.length < 6) {
        return { isValid: false, message: "Password must be at least 6 characters long" };
    }

    if (name && name.length < 3) {
        return { isValid: false, message: "Name must be at least 3 characters long" };
    }

    return { isValid: true, message: null };
}