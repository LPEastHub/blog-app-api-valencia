const bcrypt = require('bcrypt');
const User = require('../models/User');
const auth = require('../auth');

// Register User
module.exports.registerUser = async (req, res) => {
    try {
        const { username, email, password, isAdmin } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).send({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            isAdmin: isAdmin || false
        });

        await newUser.save();
        res.status(201).send({ message: 'User registered successfully!' });

    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};

// Login User
module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).send({ message: 'Invalid credentials' });
        }

        const token = auth.createAccessToken(user);

        res.status(200).send({ 
            message: 'Login successful',
            access: token 
        });

    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};