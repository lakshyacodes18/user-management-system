import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Global Middleware ----
app.use(cors());
app.use(express.json());

// ---- Health Check ----
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "User Management System API is running",
    data: { version: "1.0.0" },
  });
});

// ---- Routes ----
app.use("/users", userRoutes);

// ---- 404 Handler ----
app.use(notFoundHandler);

// ---- Global Error Handler (must be last) ----
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
