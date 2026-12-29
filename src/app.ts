import express from "express";
import courseRouter from "./routes/course";

const app = express();

app.use(express.json());
app.use("/courses", courseRouter);

export default app;
