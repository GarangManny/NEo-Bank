// Dao/user-dao.js
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });


const Logger = require('../logger/logger');
const log = new Logger('User-Dao');

const mongoose = require('mongoose');
mongoose.set('strictQuery', false);

const userSchema = require('../models/user-schema-model').mongoUserSchema;
const UserModel = mongoose.model('User', userSchema);

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const dbUrl = process.env.MONGODB_URL;
const secretKey = process.env.JWT_SECRET_KEY || "1122";

try {
  mongoose.connect(dbUrl);
  log.info('Connected to MongoDB');
} catch (error) {
  log.error('DB connection failed: ' + error);
}

// ---------------- OTP Logic ----------------
const otpStore = new Map();

async function sendOtp(phoneNo) {
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  otpStore.set(phoneNo, { otp, createdAt: Date.now() });
  log.info(`Generated OTP ${otp} for ${phoneNo}`);
  return otp;
}

async function verifyOtp(phoneNo, otp) {
  const record = otpStore.get(phoneNo);
  if (!record) return false;
  const isValid = record.otp === otp && Date.now() - record.createdAt < 5 * 60 * 1000;
  if (isValid) otpStore.delete(phoneNo);
  return isValid;
}

// ---------------- User Registration ----------------
async function registerUser({ phoneNo, name, pin, email, username }) {
  const existing = await UserModel.findOne({ phoneNo });
  if (existing) throw new Error('User already exists for this phone number');

  // Generate CashTag if not provided
  let finalUsername = username;
  if (!finalUsername) {
    const firstName = name.split(' ')[0].toLowerCase();
    const digits = phoneNo.replace(/\D/g, ''); // keep numbers only
    const last3 = digits.slice(-3); // get last 3 digits
    finalUsername = `$${firstName}${last3}`;
  }

  // ensure uniqueness
  let exists = await UserModel.findOne({ username: finalUsername });
  if (exists) {
    const randomSuffix = Math.floor(Math.random() * 1000);
    finalUsername = `${finalUsername}${randomSuffix}`;
  }

  const hashedPin = bcrypt.hashSync(pin, 10);

  const newUser = new UserModel({
    phoneNo,
    name,
    email: email || '',
    pin: hashedPin,
    username: finalUsername
  });

  await newUser.save();
  log.info(`User registered: ${phoneNo} (${finalUsername})`);
  return newUser;
}
  

// ---------------- Login Validation ----------------
async function validateLoginUser( loginInfo,response) {
    // Note: The logic below assumes 'User' is the exported Mongoose model
    // 1. Find User by phoneNo OR username
    // Using $or for flexibility, and filtering to handle cases where one is undefined
    const user = await UserModel.findOne({ phoneNo: loginInfo.phoneNo
    }); 

    // 2. Initial Security Check: User Not Found or Account Locked
    if (!user) {
        // Use generic 401 response for security (avoids user enumeration)
        log.warn(`Login attempt failed: User not found for ${ phoneNo}`);
        return res.status(401).json({ message: "Invalid credentials." });
    }
    
    // 3. CHECK FOR EXISTING LOCKOUT
    if (user.lockUntil && user.lockUntil > Date.now()) {
        const remainingTime = Math.ceil((user.lockUntil - Date.now()) / 60000); 
        return responseatus(403).json({ 
            message: `Account locked. Please try again in ${remainingTime} minutes.` 
        });
    }

    // 4. PIN COMPARISON
    // Use the secure, async bcrypt.compare() instead of compareSync()
    const isMatch = await bcrypt.compare(loginInfo.pin, user.pin); 
    
    if (isMatch) {
        // --- SUCCESSFUL LOGIN ---
        
        // Reset lockout status if necessary
        if (user.failedLoginAttempts > 0) {
            user.failedLoginAttempts = 0;
            user.lockUntil = null;
            await user.save();
        }
        
        // Token generation logic adopted from validateLoginUser
        const jwtToken = jwt.sign({ username: user.username, phoneNo: user.phoneNo }, secretKey);
        log.info(`${user.username || user.phoneNo} validated successfully`);

        // Send response adopted from validateLoginUser
        return response.header('x-auth-token', jwtToken).send({
            username: user.username,
            'x-auth-token': jwtToken,
            messageCode: 'USRV',
            message: 'Valid credential.'
        });

    } else {
        // --- FAILED LOGIN ---
        log.warn(`Wrong PIN for ${user.username || user.phoneNo}`);

        // Lockout logic adopted from previous loginUser
        user.failedLoginAttempts += 1;
        
        if (user.failedLoginAttempts >= MAX_ATTEMPTS) {
            user.lockUntil = new Date(Date.now() + LOCK_TIME_MS);
            response.statust(401).json({ message: "Invalid credentials. Account locked." });
        } else {
            // Use generic response message from validateLoginUser (but use 401 status)
            // Note: I'm replacing the vulnerable 'USRNPI' message with a generic one for security.
            response.statust(401).json({ message: "Invalid credentials." });
        }
        
        await user.save();
    }
};

// ---------------- User Retrieval ----------------
async function getUserByUsername(username, response) {
  const result = await UserModel.find({ username });
  if (!result || result.length === 0) {
    return response.status(404).send({
      messageCode: 'USRFE',
      message: 'No user found by username ' + username
    });
  }
  log.info('User retrieved: ' + username);
  return response.send(result);
}

module.exports = {
  sendOtp,
  verifyOtp,
  registerUser,
  validateLoginUser,
  getUserByUsername
};
