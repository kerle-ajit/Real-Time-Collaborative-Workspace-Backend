const express = require("express");
const cors = require("cors");
const limiter = require("./config/rateLimit");
const logger = require("./config/logger");
const v1Routes = require("./routes/v1.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(limiter);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// API Routes
app.use("/api/v1", v1Routes);

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

module.exports = app;
