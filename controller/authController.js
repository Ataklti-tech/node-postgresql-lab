const { where } = require("sequelize");
const { User } = require("../db/models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const generateToken = (payload) => {
  return jwt.sign({ payload }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};
const signup = catchAsync(async (req, res, next) => {
  try {
    const body = req.body;

    if (!["1", "2"].includes(body.userType)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid user type",
      });
    }

    const newUser = await User.create({
      userType: body.userType,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      password: body.password,
      confirmPassword: body.confirmPassword,
    });

    const result = newUser.toJSON();

    delete result.password;
    delete result.deletedAt;

    result.token = generateToken({
      id: result.id,
    });

    if (!result) {
      return res.status(400).json({
        status: "fail",
        message: "Failed to create new user",
      });
    }

    return res.status(201).json({
      status: "success",
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    // return next("Please provide valid email and password");
    res.status(400).json({
      status: "fail",
      message: "Please provide email and password",
    });
  }

  const user = await User.findOne({ where: { email } });

  if (!user) {
    // return res.status(404).json({
    //   status: "fail",
    //   message: "Failed, User not found",
    // });
    return next(new AppError("User not found", 404));
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res
      .status(404)
      .json({ status: "failed", message: "Password mismatched" });
  }

  const result = user.toJSON();
  delete result.password;
  delete result.deletedAt;

  // result.token = generateToken(user.id, 201, res);
  result.token = generateToken({ id: result.id });
  return res
    .status(200)
    .json({ status: "success", message: "Logged in", data: result });
});

const changePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findOne(req.user.id).select("+password");

  if (currentPassword != user.password) {
    return next(new AppError("Current password is incorrect", 401));
  }

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;

  await user.save();

  generateToken(user, 200, res);
});

module.exports = { signup, login };
