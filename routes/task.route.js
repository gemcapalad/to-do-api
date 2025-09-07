import express from "express";
import {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

const router = express.Router();

router.get("/", getAllTasks);
router.get("/:id", getTask);

router.post("/", createTask);

// update a task
router.put("/:id", updateTask);

// delete a task
router.delete("/:id", deleteTask);

export default router;
