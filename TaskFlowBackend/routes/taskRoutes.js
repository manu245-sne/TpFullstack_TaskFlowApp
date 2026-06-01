import express from "express";
import {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

// Routes CRUD
router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTaskStatus);
router.delete("/:id", deleteTask);

export default router;
