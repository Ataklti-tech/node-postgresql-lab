const { User } = require("../db/models/user");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const getAllUsers = catchAsync(async (req, res, next) => {
  const user = await User.findAll({ where: { userId: req.user.id } });

  return res.status(200).json({
    status: "success",
    data: user,
    result: user.length,
  });
});
const getUser = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ where: { userId: req.params.id } });

  return res.status(200).json({
    status: "success",
    result: user,
  });
});
const deleteUser = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ where: { userId: req.params.id } });

  await user.destroy();

  return res.status(204).json({
    status: "success",
    message: `${user} is deleted successfully`,
  });
});
const updateUser = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ where: { userId: req.params.id } });

  await user.update(req.body);

  return res.status(200).json({
    status: "success",
    message: `${user.firstName}'s info updated successfully`,
  });
});

module.exports = { getAllUsers, getUser, deleteUser, updateUser };
