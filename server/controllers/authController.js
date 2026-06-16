const crypto = require('crypto');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const { sendTokenCookie } = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');

// Shape the user object we send back to the client (no password).
function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
  };
}

// POST /api/auth/signup
async function signup(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  const { name, username, email, password } = req.body;

  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) {
    return res
      .status(409)
      .json({ message: 'Email or username is already taken' });
  }

  const user = await User.create({ name, username, email, password });
  sendTokenCookie(res, user._id);
  return res.status(201).json({ user: publicUser(user) });
}

// POST /api/auth/login
async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  const { email, password } = req.body;

  // password has select:false, so explicitly request it
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  sendTokenCookie(res, user._id);
  return res.json({ user: publicUser(user) });
}

// POST /api/auth/logout
function logout(req, res) {
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
  return res.json({ message: 'Logged out' });
}

// GET /api/auth/me  (protected)
function getMe(req, res) {
  return res.json({ user: publicUser(req.user) });
}

// POST /api/auth/forgot-password
async function forgotPassword(req, res) {
  const { email } = req.body;
  const user = await User.findOne({ email });

  // Always respond the same way so we don't leak which emails exist.
  if (user) {
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    await sendEmail({
      to: user.email,
      subject: 'Reset your MyForum App password',
      text: `Reset your password using this link (valid 1 hour):\n${resetUrl}`,
    });
  }

  return res.json({
    message: 'If that email exists, a reset link has been sent.',
  });
}

// POST /api/auth/reset-password/:token
async function resetPassword(req, res) {
  const { password } = req.body;
  if (!password || password.length < 6) {
    return res
      .status(400)
      .json({ message: 'Password must be at least 6 characters' });
  }

  // The URL token is plain; we stored its hash.
  const hashed = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: 'Token is invalid or has expired' });
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendTokenCookie(res, user._id);
  return res.json({ user: publicUser(user) });
}

module.exports = {
  signup,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
};
