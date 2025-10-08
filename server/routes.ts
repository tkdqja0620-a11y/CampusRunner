import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRunningSessionSchema, insertAdvertisementSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // GET /api/runnings - 모집중이고 미래 날짜인 러닝 조회
  app.get("/api/runnings", async (req, res) => {
    try {
      const sessions = await storage.getActiveRunningSessions();
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching active running sessions:", error);
      res.status(500).json({ error: "Failed to fetch running sessions" });
    }
  });

  // GET /api/runnings/all - 관리자용 모든 러닝 조회
  app.get("/api/runnings/all", async (req, res) => {
    try {
      const sessions = await storage.getAllRunningSessions();
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching all running sessions:", error);
      res.status(500).json({ error: "Failed to fetch running sessions" });
    }
  });

  // GET /api/runnings/:id - 특정 러닝 조회
  app.get("/api/runnings/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const session = await storage.getRunningSessionById(id);
      
      if (!session) {
        return res.status(404).json({ error: "Running session not found" });
      }
      
      res.json(session);
    } catch (error) {
      console.error("Error fetching running session:", error);
      res.status(500).json({ error: "Failed to fetch running session" });
    }
  });

  // POST /api/runnings - 새 러닝 개설
  app.post("/api/runnings", async (req, res) => {
    try {
      const validatedData = insertRunningSessionSchema.parse(req.body);
      const session = await storage.createRunningSession(validatedData);
      res.status(201).json(session);
    } catch (error) {
      console.error("Error creating running session:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error });
      }
      res.status(500).json({ error: "Failed to create running session" });
    }
  });

  // PATCH /api/runnings/:id/status - 러닝 상태 변경 (소프트 삭제)
  app.patch("/api/runnings/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      
      const session = await storage.updateRunningSessionStatus(id, status);
      
      if (!session) {
        return res.status(404).json({ error: "Running session not found" });
      }
      
      res.json(session);
    } catch (error) {
      console.error("Error updating running session status:", error);
      res.status(500).json({ error: "Failed to update running session status" });
    }
  });

  // POST /api/runnings/:id/join - 러닝 참여
  app.post("/api/runnings/:id/join", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      // 먼저 세션을 조회하여 참여 가능한지 확인
      const existingSession = await storage.getRunningSessionById(id);
      
      if (!existingSession) {
        return res.status(404).json({ error: "Running session not found" });
      }
      
      if (existingSession.currentParticipants >= existingSession.maxParticipants) {
        return res.status(400).json({ error: "Running session is full" });
      }
      
      if (existingSession.status !== "모집중") {
        return res.status(400).json({ error: "Running session is not accepting participants" });
      }
      
      const session = await storage.joinRunningSession(id);
      res.json(session);
    } catch (error) {
      console.error("Error joining running session:", error);
      res.status(500).json({ error: "Failed to join running session" });
    }
  });

  // POST /api/ads - 광고 신청 등록
  app.post("/api/ads", async (req, res) => {
    try {
      const validatedData = insertAdvertisementSchema.parse(req.body);
      const ad = await storage.createAdvertisement(validatedData);
      res.status(201).json(ad);
    } catch (error) {
      console.error("Error creating advertisement:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error });
      }
      res.status(500).json({ error: "Failed to create advertisement" });
    }
  });

  // GET /api/ads - 관리자용 모든 광고 조회
  app.get("/api/ads", async (req, res) => {
    try {
      const ads = await storage.getAllAdvertisements();
      res.json(ads);
    } catch (error) {
      console.error("Error fetching advertisements:", error);
      res.status(500).json({ error: "Failed to fetch advertisements" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
