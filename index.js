const express = require("express");
require("dotenv").config();
const connectDB = require("./src/config/db");

const app = express();
app.use(express.json());

connectDB();


const userRouter = require("./src/modules/user/user.route");
app.use("/api/users", userRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server ${PORT}-portda ishlayapti`));