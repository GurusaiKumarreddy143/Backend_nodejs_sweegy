const User = require('../models/User');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotEnv = require('dotenv');

dotEnv.config();

const secretkey = process.env.wahtIsYourName;

const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "email already exists" });
        }
        const hashedpassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedpassword
        });

        await newUser.save();
        res.status(201).json({ message: "user registered successfully" });

    } catch (error) {
        console.error('registerUser error:', error);
        res.status(500).json({ message: "internal server error", error: error.message });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "invalid credentials" });
        }
        const token = jwt.sign({ userId: user._id }, secretkey, { expiresIn: "7d" });

        res.status(200).json({
            message: "user logged in successfully",
            token,
            username: user.username,
            email: user.email
        });

    } catch (error) {
        console.error('loginUser error:', error);
        res.status(500).json({ message: "internal server error", error: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ user });
    } catch (error) {
        console.error('getUserById error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = { registerUser, loginUser, getUserById };
