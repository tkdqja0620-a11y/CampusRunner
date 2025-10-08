import { 
  runningSessions, 
  advertisements,
  type RunningSession, 
  type InsertRunningSession,
  type Advertisement,
  type InsertAdvertisement 
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, sql } from "drizzle-orm";

export interface IStorage {
  // Running Sessions
  getActiveRunningSessions(): Promise<RunningSession[]>;
  getAllRunningSessions(): Promise<RunningSession[]>;
  getRunningSessionById(id: number): Promise<RunningSession | undefined>;
  createRunningSession(session: InsertRunningSession): Promise<RunningSession>;
  updateRunningSessionStatus(id: number, status: string): Promise<RunningSession | undefined>;
  joinRunningSession(id: number): Promise<RunningSession | undefined>;
  
  // Advertisements
  getAllAdvertisements(): Promise<Advertisement[]>;
  createAdvertisement(ad: InsertAdvertisement): Promise<Advertisement>;
}

export class DatabaseStorage implements IStorage {
  // Running Sessions
  async getActiveRunningSessions(): Promise<RunningSession[]> {
    const now = new Date();
    const sessions = await db
      .select()
      .from(runningSessions)
      .where(
        and(
          eq(runningSessions.status, "모집중"),
          gte(runningSessions.runningDateTime, now)
        )
      )
      .orderBy(runningSessions.runningDateTime);
    return sessions;
  }

  async getAllRunningSessions(): Promise<RunningSession[]> {
    const sessions = await db
      .select()
      .from(runningSessions)
      .orderBy(runningSessions.runningDateTime);
    return sessions;
  }

  async getRunningSessionById(id: number): Promise<RunningSession | undefined> {
    const [session] = await db
      .select()
      .from(runningSessions)
      .where(eq(runningSessions.id, id));
    return session || undefined;
  }

  async createRunningSession(insertSession: InsertRunningSession): Promise<RunningSession> {
    const [session] = await db
      .insert(runningSessions)
      .values(insertSession)
      .returning();
    return session;
  }

  async updateRunningSessionStatus(id: number, status: string): Promise<RunningSession | undefined> {
    const [session] = await db
      .update(runningSessions)
      .set({ status })
      .where(eq(runningSessions.id, id))
      .returning();
    return session || undefined;
  }

  async joinRunningSession(id: number): Promise<RunningSession | undefined> {
    const [session] = await db
      .update(runningSessions)
      .set({ currentParticipants: sql`${runningSessions.currentParticipants} + 1` })
      .where(eq(runningSessions.id, id))
      .returning();
    return session || undefined;
  }

  // Advertisements
  async getAllAdvertisements(): Promise<Advertisement[]> {
    const ads = await db
      .select()
      .from(advertisements)
      .orderBy(advertisements.createdAt);
    return ads;
  }

  async createAdvertisement(insertAd: InsertAdvertisement): Promise<Advertisement> {
    const [ad] = await db
      .insert(advertisements)
      .values(insertAd)
      .returning();
    return ad;
  }
}

export const storage = new DatabaseStorage();
