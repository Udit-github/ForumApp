const jwt = require('jsonwebtoken');

// Sign a JWT for a user id.
function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// Sign a token and set it as an httpOnly cookie on the response.
function sendTokenCookie(res, userId) {
  const token = signToken(userId);
  const isProd = process.env.NODE_ENV === 'production';

  res.cookie('token', token, {
    httpOnly: true, // not readable by client JS (XSS-safe)
    secure: isProd, // HTTPS only in production
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
}

module.exports = { signToken, sendTokenCookie };
