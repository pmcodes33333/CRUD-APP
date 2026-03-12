import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";

const PORT = process.env.PORT || 5000;

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => {
  res.json({ message: "MERN Todo API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
