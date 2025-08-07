const express = require("express");
const dotenv = require("dotenv");
const router = require("./routes/router.js");
const cors = require("cors");
const loggerMiddleware = require("./middleware/logger-middleware.js");
dotenv.config();

const app = express();
app.use(cors());
app.use(loggerMiddleware);

app.use(express.json());
app.use("/api/v1", router);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
