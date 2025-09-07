import mongoose from "mongoose";
import express from "express";
import router from "./routes/task.route.js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/api/tasks", router);

app.get("/", (req, res) => {
  res.send("Welcome to Gem's To-do List API!");
});

mongoose
  .connect(
    `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@backenddb.einyb5f.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB`
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed!");
  });
