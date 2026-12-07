# 🔐 Authentication Features - Quick Reference

## 📊 User Registration Flow

```
User → Register Page
     ↓ (Enter: name, email, phone*, password, role)
Backend Creates User + Generates OTPs
     ↓
Frontend → Email Verification Page
     ↓ (Enter 6-digit email OTP)
Backend Validates & Sets emailVerified = true
     ↓
Frontend → Phone Verification Page* (if phone provided)
     ↓ (Enter 6-digit phone OTP)
Backend Validates & Sets phoneVerified = true
     ↓
User → Dashboard
```

## 🔑 Password Recovery Flow

```
User → Login Page (clicks "Forgot password?")
     ↓ (Redirects to Forgot Password)
User → Email Input
     ↓ (Backend generates resetToken)
Email Sent with Reset Code
     ↓
User → Reset Token + New Password Input
     ↓ (Backend validates token & updates password)
Success Message
     ↓
User → Redirected to Login
```

## 📱 Resend Code Flow

```
User → Verification Page (clicks "Resend Code")
     ↓
Backend Generates New OTP
     ↓
Simulated Email/SMS (in current version)
     ↓
User → Enters New Code
     ↓
Verification Success
```

## 🗄️ Database Fields Reference

### User Model - Authentication Fields

| Field | Type | Default | Purpose |
|-------|------|---------|---------|
| `phone` | STRING | null | User's phone number |
| `emailVerified` | BOOLEAN | false | Email verification status |
| `phoneVerified` | BOOLEAN | false | Phone verification status |
| `emailVerificationCode` | STRING | null | Current email OTP |
| `phoneVerificationCode` | STRING | null | Current phone OTP |
| `resetToken` | STRING | null | Password reset token |
| `resetTokenExpiry` | DATE | null | When reset token expires |

## 🎯 API Response Examples

### Registration Success
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "student",
    "emailVerified": false,
    "phoneVerified": false
  },
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "message": "Registration successful. Please verify your email and phone."
}
```

### Email Verification Success
```json
{
  "message": "Email verified successfully"
}
```

### Forgot Password Response
```json
{
  "message": "Password reset code sent to your email",
  "resetToken": "a1b2c3d4e5f6..."
}
```

### Error Response
```json
{
  "message": "Invalid verification code"
}
```

## 🧪 Example cURL Commands

### Register
```bash
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "password": "pass123",
    "role": "student"
  }'
```

### Verify Email
```bash
curl -X POST http://localhost:4000/auth/verify-email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "code": "123456"
  }'
```

### Forgot Password
```bash
curl -X POST http://localhost:4000/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com"
  }'
```

### Reset Password
```bash
curl -X POST http://localhost:4000/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "resetToken": "a1b2c3d4e5f6...",
    "newPassword": "newpass123"
  }'
```

## 🎨 Frontend Components Map

```
App.jsx
  ├── NavBar.jsx (Dark mode toggle)
  ├── Login.jsx (+ Forgot password link)
  ├── Register.jsx (+ Phone field)
  ├── VerifyEmail.jsx (NEW)
  ├── VerifyPhone.jsx (NEW)
  ├── ForgotPassword.jsx (NEW)
  ├── Dashboard.jsx
  ├── EventList.jsx
  └── ... other pages
```

## 🛠️ Configuration & Constants

### OTP Format
- **Length**: 6 digits
- **Type**: Numeric (0-9)
- **Generation**: `Math.floor(Math.random() * 900000) + 100000`

### Password Reset Token
- **Type**: Hex string
- **Length**: 64 characters (32 bytes)
- **Source**: `crypto.randomBytes(32).toString('hex')`

### Token Expiry
- **Reset Token**: 1 hour (3600000 ms)
- **JWT Token**: 7 days

## ✨ UX Features

### Visual Feedback
- ✅ Success messages (green, with checkmark)
- ⚠️ Error messages (red, with warning icon)
- ℹ️ Info messages (blue, for resend confirmations)
- ⏳ Loading states (text changes, button disabled)

### Form Validation
- Email format validation
- Password confirmation match
- Phone number format (optional)
- 6-digit OTP enforcement
- Minimum password length (6 chars)

### User Guidance
- Clear labels and placeholders
- Step indicators (if applicable)
- "Resend code" option after timeout
- "Forgot password?" link on login
- Direct links between related pages

## 🔒 Security Checklist

- [x] Passwords hashed with bcrypt (10 rounds)
- [x] OTPs stored securely
- [x] Reset tokens randomly generated
- [x] Reset tokens time-limited (1 hour)
- [x] One-time use enforcement
- [x] JWT tokens with expiry
- [x] Input validation
- [ ] Rate limiting (TODO)
- [ ] Email verification sending (TODO - mock currently)
- [ ] SMS sending (TODO - mock currently)
- [ ] HTTPS enforcement (TODO - production)
- [ ] CORS configuration (TODO - review)

## 📈 Next Steps

1. **Email Integration** - Real email service (SendGrid, AWS SES)
2. **SMS Integration** - Twilio or AWS SNS for phone verification
3. **Rate Limiting** - Prevent brute force attacks
4. **Audit Logging** - Track all auth events
5. **Two-Factor Authentication** - Additional security layer
6. **Social Login** - OAuth integration
7. **Email Templates** - Professional HTML emails
8. **Testing** - Unit and integration tests

## 📚 Files Modified/Created

### Backend
- ✅ `models/user.js` - Added new fields
- ✅ `controllers/authController.js` - New auth methods
- ✅ `routes/auth.js` - New auth endpoints

### Frontend
- ✅ `App.jsx` - New routes
- ✅ `pages/Login.jsx` - Added forgot password link
- ✅ `pages/Register.jsx` - Added phone field
- ✅ `pages/VerifyEmail.jsx` - NEW
- ✅ `pages/VerifyPhone.jsx` - NEW
- ✅ `pages/ForgotPassword.jsx` - NEW

## 🐛 Troubleshooting

**Q: Verification code not working?**
- A: Check that the code matches exactly (6 digits)
- Check the user email/phone in the request
- Verify the code was generated (check response)

**Q: Reset token expired?**
- A: Tokens are only valid for 1 hour
- User needs to restart forgot password flow

**Q: Phone verification skipped?**
- A: Phone field is optional during registration
- Set `phone: null` if not provided

**Q: Password not updating?**
- A: Ensure new password is at least 6 characters
- Confirm passwords must match
- Reset token must be valid and not expired
