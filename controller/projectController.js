const { Project } = require("../db/models/project");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const getAllProjects = catchAsync(async (req, res, next) => {
  const projects = await Project.findAll({ where: { userId: req.user.id } });

  return res.status(200).json({
    status: "success",
    results: projects.length,
    data: projects,
  });
});
const getProject = catchAsync(async (req, res, next) => {
  const project = Project.findOne({
    where: { projectId: req.params.id, userId: req.user.id },
  });
  return res.status(200).json({
    status: "success",
    results: project,
  });
});
const createProject = catchAsync(async (req, res, next) => {
  const { title, description, status } = req.body;

  const project = await Project.create({
    title,
    description,
    status,
    userId: req.user.id,
  });

  return res.status(201).json({
    status: "success",
    result: project,
  });
});
const updateProject = catchAsync(async (req, res, next) => {
  const { title, description, status } = req.body;

  const project = await Project.findOne({
    where: { projectId: req.params.id, userId: req.user.id },
  });

  if (!project) {
    return next(new AppError("Project not found", 404));
  }
  await project.update(req.body);

  return res.status(200).json({
    status: "success",
    result: project,
    data: "Project Updated Successfully",
  });
});
const deleteProject = catchAsync(async (req, res, next) => {
  const project = await Project.findOne({
    where: { projectId: req.params.id, userId: req.user.id },
  });
  if (!project) {
    return next(new AppError("Project not found", 404));
  }

  await project.destroy();
});

module.exports = {
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
};
