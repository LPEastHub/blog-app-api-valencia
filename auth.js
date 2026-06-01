const jwt = require("jsonwebtoken");
require("dotenv").config();

// [SECTION] Token Creation
module.exports.createAccessToken = (user) => {
    const data = {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin
    };

    // Fallback included just in case the .env key is missing during testing
    const secret = process.env.JWT_SECRET || "fallback_secret_key";
    
    return jwt.sign(data, secret, {});
};

// [SECTION] Verify Token Middleware
module.exports.verify = (req, res, next) => {
    let token = req.headers.authorization;

    if (typeof token === "undefined") {
        return res.status(401).send({ auth: "Failed. No Token" });
    } else {
        // Splitting "Bearer <token>" to extract just the token string
        token = token.slice(7, token.length);
        const secret = process.env.JWT_SECRET || "fallback_secret_key";

        jwt.verify(token, secret, function (err, decodedToken) {
            if (err) {
                return res.status(403).send({
                    auth: "Failed",
                    message: err.message
                });
            } else {
                // Stores the user payload (id, email, isAdmin) into the request object
                req.user = decodedToken;
                next();
            }
        });
    }
};

// [SECTION] Verify Admin Middleware
module.exports.verifyAdmin = (req, res, next) => {
    // Checks the isAdmin property embedded in the token payload by the verify middleware
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        return res.status(403).send({
            auth: "Failed",
            message: "Action Forbidden"
        });
    }
};

// [SECTION] Error Handler
module.exports.errorHandler = (err, req, res, next) => {
    console.error(err);
    const errorMessage = err.message || 'Internal Server Error';
    res.status(500).send({ message: errorMessage });
};