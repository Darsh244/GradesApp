import express, { type Express, type Request, type Response } from "express";
import courseRouter from "./routes/courses";
import assessmentRouter from "./routes/assessment";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/courses", courseRouter);
app.use("/courses/:id/assessments", assessmentRouter);

app.listen(port);
