import express from "express";
import courseRouter from "./routes/course";
import userRouter from "./routes/user";

const app = express();

app.use(express.json());
app.use("/courses", courseRouter);
app.use("/auth", userRouter);

export default app;
