# CampusEventHub - Authentication Features

## 🎯 New Features Added

### 1. **Email Verification** ✅
- Users receive a 6-digit verification code upon registration
- Verify email through `/verify-email` page
- Resend functionality if code expires
- Email verification status tracked in user profile

### 2. **Phone Number Verification** 📱
- Optional phone number field during registration
- Users can verify their phone with 6-digit code
- Resend functionality available
- Phone verification status tracked

### 3. **Forgot Password Recovery** 🔐
- Users can request password reset via email
- 2-step process:
  - Step 1: Enter email to receive reset code
  - Step 2: Enter reset token and new password
- Reset tokens expire after 1 hour
- Password reset link available on login page

## 📋 Database Schema Updates

### User Model - New Fields
```javascript
{
  phone: STRING,
  emailVerified: BOOLEAN (default: false),
  phoneVerified: BOOLEAN (default: false),
  emailVerificationCode: STRING,
  phoneVerificationCode: STRING,
  resetToken: STRING,
  resetTokenExpiry: DATE
}
```

## 🔌 Backend API Endpoints

### Authentication Routes

#### Register User
```
POST /auth/register
Body: {
  name: string,
  email: string,
  password: string,
  phone: string (optional),
  role: 'student' | 'organizer' | 'admin'
}
Response: {
  user: {...},
  token: string,
  message: "Registration successful. Please verify your email and phone."
}
```

#### Email Verification
```
POST /auth/verify-email
Body: {
  email: string,
  code: string (6-digit OTP)
}
Response: {
  message: "Email verified successfully"
}
```

#### Phone Verification
```
POST /auth/verify-phone
Body: {
  email: string,
  code: string (6-digit OTP)
}
Response: {
  message: "Phone verified successfully"
}
```

#### Resend Email Code
```
POST /auth/resend-email-code
Body: {
  email: string
}
Response: {
  message: "Verification code sent to email"
}
```

#### Resend Phone Code
```
POST /auth/resend-phone-code
Body: {
  email: string
}
Response: {
  message: "Verification code sent to phone"
}
```

#### Forgot Password
```
POST /auth/forgot-password
Body: {
  email: string
}
Response: {
  message: "Password reset code sent to your email",
  resetToken: string
}
```

#### Reset Password
```
POST /auth/reset-password
Body: {
  email: string,
  resetToken: string,
  newPassword: string
}
Response: {
  message: "Password reset successfully"
}
```

#### Login (unchanged)
```
POST /auth/login
Body: {
  email: string,
  password: string
}
```

## 🎨 Frontend Pages

### 1. **Register.jsx** - Updated
- Added phone number input field
- Redirects to email verification after registration
- Phone field is optional

### 2. **VerifyEmail.jsx** - New
- 6-digit code input (numeric only)
- Visual feedback with emoji indicators
- Resend code functionality
- Auto-redirect to dashboard on success

### 3. **VerifyPhone.jsx** - New
- 6-digit code input for phone verification
- Same UX as email verification
- Optional verification (can skip)
- Resend code functionality

### 4. **ForgotPassword.jsx** - New
- 2-step password recovery flow
- Step 1: Email input for code
- Step 2: Enter reset token and new password
- Confirm password matching validation
- Links back to login page

### 5. **Login.jsx** - Updated
- Added "Forgot password?" link in red
- Link redirects to `/forgot-password`

## 🛣️ New Routes

```
GET / - Home page
POST /auth/register - User registration
POST /auth/login - User login
POST /auth/verify-email - Email verification
POST /auth/verify-phone - Phone verification
POST /auth/resend-email-code - Resend email OTP
POST /auth/resend-phone-code - Resend phone OTP
POST /auth/forgot-password - Request password reset
POST /auth/reset-password - Reset password with token
GET /forgot-password - Forgot password form
GET /verify-email - Email verification form
GET /verify-phone - Phone verification form
```

## 🔐 Security Features

✅ **Password Reset Security**
- Reset tokens are randomly generated 32-byte hexadecimal values
- Tokens expire after 1 hour
- One-time use only
- Tokens stored securely in database

✅ **OTP Security**
- 6-digit random OTPs generated for each verification
- Stored in database for validation
- Cleared after successful verification

✅ **Password Hashing**
- All passwords automatically hashed with bcrypt (10 salt rounds)
- Hashing done on create and update

## 💻 Usage Flow

### Registration & Email Verification
1. User visits `/register`
2. Fills in name, email, password, optional phone, and role
3. Clicks "Create Account"
4. System sends email with 6-digit OTP
5. User redirected to `/verify-email`
6. User enters OTP and clicks verify
7. Redirected to `/verify-phone` (if phone provided) or dashboard

### Phone Verification
1. User enters 6-digit code sent to phone
2. Clicks "Verify Phone"
3. Redirected to dashboard

### Password Recovery
1. User clicks "Forgot password?" on login page
2. Enters email address
3. System sends reset token to email
4. User enters reset token and new password
5. System validates token and updates password
6. Redirected to login page

## 🧪 Testing the Features

### Test Email Verification
```bash
POST http://localhost:4000/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "student"
}
```

### Test Email Verification
```bash
POST http://localhost:4000/auth/verify-email
{
  "email": "john@example.com",
  "code": "123456"
}
```

## 📱 Responsive Design

All new pages are:
- ✅ Mobile responsive
- ✅ Dark mode compatible
- ✅ Accessible (keyboard navigation)
- ✅ Touch-friendly
- ✅ Clear error messages

## 🎯 Next Steps (Optional Enhancements)

1. **Email Integration** - Connect to email service (SendGrid, AWS SES, etc.)
2. **SMS Integration** - Connect to SMS service (Twilio, AWS SNS, etc.)
3. **Two-Factor Authentication** - Add 2FA option
4. **Social Login** - Google, GitHub OAuth
5. **Account Recovery** - Security questions backup
6. **Email Templates** - Professional HTML email templates
7. **Rate Limiting** - Prevent brute force attacks
8. **Audit Logging** - Track all authentication events

## 🚀 Installation

No new packages required! All features use existing dependencies:
- `jsonwebtoken` - JWT token generation
- `bcrypt` - Password hashing
- `crypto` - Token generation
- `sequelize` - Database ORM

## 📝 Notes

- In production, replace OTP generation with actual email/SMS services
- Currently OTPs are generated but not sent (you'll see them in console/response)
- Reset tokens are temporary and should be implemented with email service
- Consider adding rate limiting to prevent abuse
- Add HTTPS in production for security
