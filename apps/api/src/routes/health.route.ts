import { Router } from "express";
import { prisma } from "../lib/db.js";

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

healthRouter.get("/health/ready", async (_req,res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({status: "ready"})
})