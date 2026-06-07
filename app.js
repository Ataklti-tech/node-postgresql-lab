const express = require("express");
const dotenv = require("dotenv");
dotenv.config({ path: `${process.cwd()}/.env` });
const helmet = require("helmet");
const authRouter = require("./route/authRoute");
const morgan = require("morgan");
const { apiLimiter, authLimiter } = require("./middleware/rateLimiter");
const app = express();
const catchAsync = require("./utils/catchAsync");
const AppError = require("./utils/appError");
const globalErrorHandler = require("./controller/errorController");
const projectRouter = require("./route/projectRoute");
// const { default: rateLimit } = require("express-rate-limit");

if (process.env.NODE_ENV === "Development") {
  app.use(morgan("dev"));
}

app.use(express.json());
app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "REST APIs are working",
  });
});

app.use(helmet());
app.use(morgan("dev"));

// all routes will be here

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);

app.use(
  "/{*splat}",
  catchAsync(async (req, res, next) => {
    throw new AppError("This is error", 404);
  }),
);

app.use((err, req, res, next) => {
  res
    .status(err.statusCode)
    .json({ status: err.statusCode, message: err.message, stack: err.stack });
});

app.use(globalErrorHandler);
const PORT = process.env.APP_PORT || 4000;

app.listen(PORT, () => {
  console.log("Server running");
});
