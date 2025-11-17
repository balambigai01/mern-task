import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
app.use(
  cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE"],

  })
);

app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/todo-app")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

app.use("/api/todos", todoRoutes);


app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(8000, () => console.log("Server running on port 8000"));
