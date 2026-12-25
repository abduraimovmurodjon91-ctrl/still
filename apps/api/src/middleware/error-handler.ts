import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import {
  AppError,
  NotFoundError,
  ValidationError,
} from "../utils/httpError.js";

function isClientError(
  err: unknown,
): err is { status: number; message: string } {
  return (
    typeof err === "object" &&
    err !== null &&
    "status" in err &&
    typeof err.status === "number" &&
    err.status >= 400 &&
    err.status < 500 &&
    "message" in err &&
    typeof err.message === "string"
  );
}

function toAppError(err: unknown): AppError | null {
  if (err instanceof AppError) return err;
  if (err instanceof ZodError)
    return new ValidationError("Validation failed", err.issues);
  if (isClientError(err))
    return new AppError(err.status, "BAD_REQUEST", err.message);
  return null;
}

export const notFound: RequestHandler = (req, _res, next) => {
  next(new NotFoundError(`Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const appError = toAppError(err)

  if (appError) {
    return res.status(appError.statusCode).json({
      error: { ...appError.toResponse().error, requestId: req.id },
    });
  }
  req.log.error({ err }, "unhandled error");
  res.status(500).json({
    error: {
      message:
        env.NODE_ENV === "production" ? "Internal server error" : String(err),
        requestId:req.id
    },
  });
};
