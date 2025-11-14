const Joi = require('joi');
const mongoose = require('mongoose');
const Logger = require('../logger/logger');
//nst log = new Logger('User-Schema-Model');
const bcrypt = require('bcryptjs');

const loginUserInputSchemaModel = Joi.object({ 
    phoneNo: Joi.string().min(3).required(),
    pin: Joi.string().min(4).required()
});

const registerInputUserSchemaModel = Joi.object({
  phoneNo: Joi.string().min(7).max(15).required(),
  name: Joi.string().min(2).required(),
  email: Joi.string().email().allow('', null),
  pin: Joi.string().min(4).max(6).required(),
  username: Joi.string().min(3).max(20).optional() // CashTag
});

const mongoUserSchema = new mongoose.Schema({
  phoneNo: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  username: { type: String, unique: true, sparse: true, default: null }, // @CashTag style
  email: { type: String, default: null },
  pin: { type: String, required: true }, // hashed
  createdAt: { type: Date, default: Date.now },
  failedLoginAttempts: { type: Number, required: true, default: 0 },
  lockUntil: { type: Date, default: null },

});
const updatePasswordInputSchemaModel = {
    phoneNo: Joi.string().min(6).required(),
    pin: Joi.string().min(8).required(),
    email: Joi.string().email().required(),
  //  dateOfBirth: Joi.date().iso().required()
}

const updateEmailInputSchemaModel = Joi.object({ 
    phoneNo: Joi.string().min(6).required(),
    email: Joi.string().email().required()
});

const updatePhoneNoInputSchemaModel = Joi.object({
    username: Joi.string().min(6).required(),
    phoneNo: Joi.string().min(10).max(10).required()
});

const getUserByUsernameInputSchemaModel = Joi.object({
    username: Joi.string().min(6).required(),
});
const getUserByPhoneNoInputSchemaModel = Joi.object({
    phoneNo: Joi.string().min(10).max(10).required()
});

const User = mongoose.model('User', mongoUserSchema);
module.exports = {
  registerInputUserSchemaModel,
    loginUserInputSchemaModel,
    updatePasswordInputSchemaModel,
    updateEmailInputSchemaModel,
    updatePhoneNoInputSchemaModel,
    getUserByUsernameInputSchemaModel,
    getUserByPhoneNoInputSchemaModel,
    mongoUserSchema,
    User
};
