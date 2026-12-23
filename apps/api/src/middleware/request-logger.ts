import { pinoHttp } from "pino-http";
import { logger } from "../lib/logger.js";
import { randomUUID } from "crypto";
export const requestLogger = pinoHttp({
  logger,
  genReqId: (req, res) => {
    const incoming = req.headers["x-request-id"];
    const id =
      typeof incoming === "string" && incoming.length <= 128
        ? incoming
        : randomUUID();
    res.setHeader("X-Request-Id", id);
    return id;
  },
  customLogLevel: (_req,res,error) => {
    if(error || res.statusCode >= 500) return "error"
    if(res.statusCode >= 400) return "warn"
    return "info"
  },
  autoLogging: {
    ignore: (req) => req.url === "/api/health"
  }
});
