// const express = require("express");
// const path = require("path");
// const app = express();

// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use("/api/user", require("./routes/userRoutes"));
// app.use("/api/roles", require("./routes/roleRoutes"));
// app.use("/api/items", require("./routes/itemRoutes"));
// app.use("/api/image", require("./routes/uploadRoutes"));
// module.exports = app;


const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// Root API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Node.js API Server is Running Successfully"
  });
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/roles", require("./routes/roleRoutes"));
app.use("/api/items", require("./routes/itemRoutes"));
app.use("/api/image", require("./routes/uploadRoutes"));

module.exports = app;
