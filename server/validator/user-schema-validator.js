const userSchemaModel = require('../models/user-schema-model');
console.log(userSchemaModel);

// ---------------------- Login ----------------------
const validateLoginUserSchema = (loginUser) => {
  return userSchemaModel.loginUserInputSchemaModel.validate(loginUser, { abortEarly: false });
};

// ---------------------- New User Registration ----------------------
const validateNewUserSchema = (newUser) => {
  return userSchemaModel.registerInputUserSchemaModel.validate(newUser, { abortEarly: false });
};

// ---------------------- Update Password ----------------------
const validateUpdatePasswordSchema = (updatePassword) => {
  return userSchemaModel.updatePasswordInputSchemaModel.validate(updatePassword, { abortEarly: false });
};

// ---------------------- Update Email ----------------------
const validateUpdateEmailSchema = (updateEmail) => {
  return userSchemaModel.updateEmailInputSchemaModel.validate(updateEmail, { abortEarly: false });
};

// ---------------------- Update Phone Number ----------------------
const validateUpdatePhoneNoSchema = (updatePhoneNo) => {
  return userSchemaModel.updatePhoneNoInputSchemaModel.validate(updatePhoneNo, { abortEarly: false });
};

// ---------------------- Get User by Username ----------------------
const validateUserByUsernameSchema = (username) => {
  return userSchemaModel.getUserByUsernameInputSchemaModel.validate(username, { abortEarly: false });
};

// ---------------------- Get User by Phone Number ----------------------
const validateUserByPhoneNoSchema = (phoneNo) => {
  return userSchemaModel.getUserByPhoneNoInputSchemaModel.validate(phoneNo, { abortEarly: false });
};

module.exports = {
  validateLoginUserSchema,
  validateNewUserSchema,
  validateUpdatePasswordSchema,
  validateUpdateEmailSchema,
  validateUpdatePhoneNoSchema,
  validateUserByUsernameSchema,
  validateUserByPhoneNoSchema,
};
