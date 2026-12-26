require("dotenv").config({});

const app = require("./src/app");
const connectdb = require("./src/db/db");

console.log("JWT_SECRET:", process.env.JWT_SECRET);

connectdb();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
