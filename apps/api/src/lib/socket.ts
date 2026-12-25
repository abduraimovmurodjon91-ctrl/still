import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { env } from "../config/env.js";
import { logger } from "./logger.js";

let io: Server | null = null;

export function initSocket(httpServer: HttpServer) {
  io = new Server(httpServer, {
    cors: { origin: env.CLIENT_ORIGIN, credentials: true },
  });

  io.on("connection", (socket) => {
    const log = logger.child({ socketId: socket.id });
    log.info("socket connected");

    socket.on(
      "ping:test",
      (ack?: (response: { ok: true; at: string }) => void) => {
        ack?.({ ok: true, at: new Date().toISOString() });
      },
    );

    socket.on("disconnect", (reason) => {
      log.info({ reason }, "socket disconnected");
    });
  });
  return io;
}

export function getId() {
  if (!io) return new Error("Socket.IO is not initilazed");
  return io;
}

export function closeSocket(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!io) return resolve();
    io.close((error) => (error ? reject(error) : resolve()));
  });
}
