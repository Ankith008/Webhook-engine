require("dotenv").config();
const express = require("express");
const eventRoutes = require("./routes/events");
require("./workers/worker");

const app = express();
app.use(express.json());

app.use("/events", eventRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
