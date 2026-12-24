import express, { type Express, type Request, type Response } from "express";
import courseRouter from "./routes/courses";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/courses", courseRouter);

app.listen(port);
