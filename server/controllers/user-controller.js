const express = require('express');
const router = express.Router();
const userValidator = require('../validator/user-schema-validator');
const userDao = require('../Dao/user-dao');
const Logger = require('../logger/logger');
const log = new Logger('User-Controller-table');
const authTokenValidator = require('../middleware/auth-token-validator');
const isNotValidSchema = require('../lib/notValidSchema')
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs'); // or whatever you are using
const { User } = require('../models/user-schema-model');
const MAX_ATTEMPTS = 5;
const LOCK_TIME_MS = 30 * 60 * 1000; // 30 minutes in milliseconds

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes (time window for counting requests)
  max: 5, // Limit each IP to 5 login requests per windowMs 
  message: {
    status: 429,
    message: "Too many login attempts from this IP, please try again after 15 minutes."
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

router.post('/send-otp', loginLimiter, async (req, res) => {
  try {
    const { phoneNo } = req.body;
    if (!phoneNo) return res.status(400).json({ message: 'Missing phoneNo' });

    const otp = await userDao.sendOtp(phoneNo);
   // return otp;
    // DEV: we log and return success. In production do NOT return otp.
    console.log('[DEV OTP]', otp);
    return res.json({ success: true, message: 'OTP sent (dev)' });
  } catch (err) {
    log.error('send-otp error: ' + err);
    return res.status(500).json({ message: 'Unable to send OTP' });
  }
});

router.post('/verify-otp',loginLimiter, async (req, res) => {
  try {
    const { phoneNo, otp } = req.body;
    if (!phoneNo || !otp) return res.status(400).json({ message: 'Missing phoneNo or otp' });

    const ok = await userDao.verifyOtp(phoneNo, otp);
    if (!ok) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });

    return res.json({ success: true, verified: true });
  } catch (err) {
    log.error('verify-otp error: ' + err);
    return res.status(500).json({ message: 'OTP verify failed' });
  }
});

// Register endpoint expects phoneNo,name,pin,email (optional).
// Before calling this endpoint, client should verify OTP using /verify-otp.
router.post('/register', async (req, res) => {
  try {
    const { phoneNo, name, pin, email } = req.body;
    if (!phoneNo || !name || !pin) return res.status(400).json({ message: 'Missing required fields' });

    // (Optional) you could require OTP verification here by storing a server-side 'verifiedPhones' set.
    // For now we assume client called /verify-otp successfully.
    const result = await userDao.registerUser({ phoneNo, name, pin, email });
    return res.json({ success: true, message: 'User created', userId: result.id });
  } catch (err) {
    const code = err.status || 500;
    return res.status(code).json({ message: err.message || 'Registration failed' });
  }
});

router.post('/validateuser',loginLimiter , async (req, res) => {
    let loginInfo = req.body || req.query;
    // joi for schema validation
    let { error } = userValidator.validateLoginUserSchema(loginInfo);
    if (isNotValidSchema.isNotValidSchema(error, res)) return;

    // Validation function manually coded no external libraries used
    // function is coming from dao
    try {
        await userDao.validateLoginUser(loginInfo, res);
    } catch (error) {
        log.error(`Error in login for username ${loginInfo.username}: ` + error);
    }
});

module.exports = router;
