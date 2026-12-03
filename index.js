const express = require("express");
const mongoose = require("mongoose");
const courses = require("./routes/courses");
const users = require("./routes/users");
const auth = require("./routes/auth");
const config = require("config");
const cors = require("cors");

const app = express();

if (!config.get("secretKey")) {
  console.error("FATAL ERROR: jwt secret key is not defined");
  process.exit(1);
}

// Autorise uniquement votre serveur de développement Vite (port 5173 par défaut)
app.use(
  cors({
    origin: "*",
  }),
);

// exposition du headers
app.use(cors({ exposedHeaders: ["x-auth-token"] }));

app.use(express.json());
// middleware Router: pour la route: courses
app.use("/api/courses", courses);
app.use("/api/users", users);
app.use("/api/auth", auth);

mongoose
  .connect("mongodb://127.0.0.1:27017/test")
  .then(() => console.log("Connected successfuly to mongodb"))
  .catch((err) => console.log(err.message));

app.get("/", (req, res) => {
  res.send("API");
});

const port = process.env.PORT || 3500;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}...`);
});
