import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";
import { apiRouter } from "./routes/index.js";
import { requestLogger } from "./middleware/request-logger.js";
import cookieParser from "cookie-parser";
import { globalLimiter } from "./middleware/rateLimit.js";

export const app = express();

if(env.NODE_ENV === "production") {
    app.set("trust proxy", 1)
}

app.use(requestLogger)
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser())

app.use("/api", globalLimiter)
app.use("/api", apiRouter);

app.use(notFound);
app.use(errorHandler);