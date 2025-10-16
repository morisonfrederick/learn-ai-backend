import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
const origin = process.env.CORS_ORIGIN;

app.use(express.json());

app.use(cors({ origin: `${origin}` }));

export default app;
