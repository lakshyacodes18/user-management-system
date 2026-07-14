import { Router } from "express";
import { getUsers, createUser } from "../controllers/userController.js";
import { validateUser } from "../middleware/validateUser.js";

const router = Router();

// GET /users - fetch all users (supports ?search= and ?sort=)
router.get("/", getUsers);

// POST /users - create a new user
router.post("/", validateUser, createUser);

export default router;
