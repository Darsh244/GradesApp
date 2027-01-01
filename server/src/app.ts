import express from "express";
import courseRouter from "./routes/course";
import userRouter from "./routes/user";

const app = express();

app.use(express.json());
app.use("/api/courses", courseRouter);
app.use("/api/auth", userRouter);

export default app;
