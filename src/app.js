const express = require("express");
const authRoutes = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const foodroutes = require("./routes/foodroute");
const fooditem = require("./routes/fooditem");
const cors = require("cors");

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: "https://your-frontend.vercel.app",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", authRoutes);
app.use("/", foodroutes);
app.use("/api", fooditem);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

module.exports = app;
