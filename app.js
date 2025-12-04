const express = require("express");
const app = express();

app.use(express.json());

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

app.get("/", (req, res) => {
  res.send("Joi Validation API Running 🚀");
});

module.exports = app;
