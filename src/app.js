const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.route");
const foodroutes = require("./routes/foodroute");
const fooditem = require("./routes/fooditem");

const app = express();

const corsOptions = {
  origin: ["https://front-quista.vercel.app/", "http://localhost:5173"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", authRoutes);
app.use("/", foodroutes);
app.use("/api", fooditem);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

module.exports = app;
