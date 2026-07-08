const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoute");
const homepage = require("./routes/homepage");

app.use(express.json());

app.use("/auth", authRoutes);

app.use("/home", homepage);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});