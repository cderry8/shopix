const jwt = require('jsonwebtoken');


const generateToken = (id, rememberMe = false) => {
    const expiresIn = rememberMe ? '30d' : '24h'; 
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn,
    });
}

module.exports = generateToken;