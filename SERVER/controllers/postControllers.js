const userSchema = require('../models/userSchema.js'); // Fixed typo in import path (changed 'modles' to 'models')
const bcrypt = require('bcrypt'); // Import bcrypt for password hashing

const register = async (req, res) => {
    try {
        // Validate input fields
        if (!req.body.username || !req.body.email_id || !req.body.password || !req.file || !req.file.filename) {
            throw new Error('All fields (username, email_id, password, and photo) are required.');
        }

        // Hash the password for security
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const post = new userSchema({
            username: req.body.username,
            email_id: req.body.email_id,
            password: hashedPassword, // Store the hashed password
            photo: `/uploadedImage/${req.file.filename}`,
        });

        const postData = await post.save();
        res.status(200).send({ success: true, message: 'User created successfully', data: postData });
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email_id, password } = req.body;

        if (!email_id || !password) {
            throw new Error('Username and password are required.');
        }

        const user = await userSchema.findOne({ email_id });
        if (!user) {
            throw new Error('User not found.');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials.');
        }

        res.status(200).send({ success: true, message: 'Login successful!', user });
    } catch (error) {
        res.status(400).send({ success: false, message: error.message });
    }
};

module.exports = {
    register,
    login,
};