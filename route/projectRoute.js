const express = require("express");

const {
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require("../controller/projectController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.route("/").get(getAllProjects);
router.route("/").post(createProject);
router.route("/:id").get(getProject);
router.route("/:id").patch(updateProject);
router.route("/:id").patch(deleteProject);

module.exports = router;
