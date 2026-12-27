require("dotenv").config({});

const app = require("./src/app");
const connectdb = require("./src/db/db");

connectdb();

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running on port " + (process.env.PORT || 3000));
});
