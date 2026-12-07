const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const { User } = require('../models');
require('dotenv').config();
const getJwtSecret = require('../config/jwt');

const emailTransporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : undefined,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: process.env.EMAIL_USER && process.env.EMAIL_PASS ? {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  } : undefined,
});

const canSendEmail = Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);

const sendEmail = async ({ to, subject, text }) => {
  if (!canSendEmail) {
    return false;
  }

  await emailTransporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject,
    text,
  });
  return true;
};

const createToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, getJwtSecret(), { expiresIn: '7d' });
};

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    if (role !== undefined && !['student', 'organizer'].includes(role)) {
      return res.status(400).json({ message: 'Invalid account type' });
    }
    if (process.env.NODE_ENV === 'production' && !canSendEmail) {
      return res.status(503).json({ message: 'Email service is not configured' });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already used' });
    
    const emailOtp = generateOTP();
    const phoneOtp = phone ? generateOTP() : null;
    
    const user = await User.create({ 
      name, 
      email, 
      password, 
      phone,
      role: role || 'student',
      emailVerificationCode: emailOtp,
      phoneVerificationCode: phoneOtp
    });
    
    const emailSent = await sendEmail({
      to: user.email,
      subject: 'CampusEventHub email verification',
      text: `Your email verification code is: ${emailOtp}`,
    });
    const token = createToken(user);
    const response = {
      user: { 
        id: user.id, 
        name: user.name, 
        email: user.email, 
        phone: user.phone,
        role: user.role, 
        emailVerified: user.emailVerified,
        phoneVerified: user.phoneVerified
      }, 
      token,
      message: 'Registration successful. Please verify your email.'
    };
    if (!emailSent && process.env.NODE_ENV !== 'production') {
      response.emailVerificationCode = emailOtp;
    }
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = createToken(user);
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Email verification
exports.verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (user.emailVerificationCode !== code) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }
    user.emailVerified = true;
    user.emailVerificationCode = null;
    await user.save();
    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Phone verification
exports.verifyPhone = async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (user.phoneVerificationCode !== code) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }
    user.phoneVerified = true;
    user.phoneVerificationCode = null;
    await user.save();
    res.json({ message: 'Phone verified successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Resend email verification code
exports.resendEmailCode = async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'production' && !canSendEmail) {
      return res.status(503).json({ message: 'Email service is not configured' });
    }
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });
    
    const code = generateOTP();
    const emailSent = await sendEmail({
      to: user.email,
      subject: 'CampusEventHub email verification',
      text: `Your email verification code is: ${code}`,
    });
    user.emailVerificationCode = code;
    await user.save();
    const response = { message: 'Verification code sent to email' };
    if (!emailSent && process.env.NODE_ENV !== 'production') {
      response.emailVerificationCode = code;
    }
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Resend phone verification code
exports.resendPhoneCode = async (req, res) => {
  res.status(503).json({ message: 'Phone verification is unavailable because SMS delivery is not configured' });
};

// Forgot password - request reset
exports.forgotPassword = async (req, res) => {
  try {
    if (process.env.NODE_ENV === 'production' && !canSendEmail) {
      return res.status(503).json({ message: 'Email service is not configured' });
    }
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Email not found' });
    
    const resetToken = generateResetToken();
    const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now
    
    user.resetToken = resetToken;
    user.resetTokenExpiry = resetTokenExpiry;
    await user.save();

    const emailSent = await sendEmail({
      to: user.email,
      subject: 'CampusEventHub password reset code',
      text: `Your password reset token is: ${resetToken}\n\nThis token expires in 1 hour.`,
    });

    const response = {
      message: emailSent
        ? 'Password reset code sent to your email.'
        : 'Password reset token generated for local development.'
    };
    if (!emailSent && process.env.NODE_ENV !== 'production') {
      response.resetToken = resetToken;
    }
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword } = req.body;
    if (typeof newPassword !== 'string' || newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    const user = await User.findOne({ email });
    
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (user.resetToken !== resetToken) {
      return res.status(400).json({ message: 'Invalid reset token' });
    }
    if (new Date() > user.resetTokenExpiry) {
      return res.status(400).json({ message: 'Reset token expired' });
    }
    
    user.password = newPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();
    
    res.json({ message: 'Password reset successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
