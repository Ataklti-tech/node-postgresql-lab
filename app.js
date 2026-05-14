const express = require("express");
const dotenv = require("dotenv");
dotenv.config({ path: `${process.cwd()}/.env` });

const authRouter = require("./route/authRoute");
const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "REST APIs are working",
  });
});

// all routes will be here

app.use("api/v1/auth", authRouter);

const PORT = process.env.APP_PORT || 4000;

app.listen(process.env.APP_PORT, () => {
  console.log("Server running");
});
