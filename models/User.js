const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true // Prevents duplicate registrations
    },
    password: {
        type: String,
        required: [true, 'Password is required'] // Will store the hashed version
    },
    isAdmin: {
        type: Boolean,
        default: false // Regular users default to false; manually toggle true for Admins
    }
});

module.exports = mongoose.model('User', userSchema);