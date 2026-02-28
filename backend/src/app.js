const authrouter = require("./routes/auth.route");
const musicrouter = require("./routes/music.route");
const cookieparsr = require("cookie-parser");
const cors = require("cors");

const express = require("express");
const app = express();

// Allow frontend dev servers to talk to this API with cookies
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
  })
);

app.use(cookieparsr());
app.use(express.json());

app.use("/api/auth", authrouter);
app.use("/api/music", musicrouter);

module.exports = app;