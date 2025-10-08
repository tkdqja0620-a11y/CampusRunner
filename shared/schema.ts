import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const runningSessions = pgTable("running_sessions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  department: text("department").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  runningDateTime: timestamp("running_date_time").notNull(),
  location: text("location").notNull(),
  maxParticipants: integer("max_participants").notNull(),
  currentParticipants: integer("current_participants").notNull().default(0),
  distance: text("distance").notNull(),
  duration: text("duration").notNull(),
  chatLink: text("chat_link").notNull(),
  status: text("status").notNull().default("모집중"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const advertisements = pgTable("advertisements", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertRunningSessionSchema = createInsertSchema(runningSessions).pick({
  name: true,
  email: true,
  department: true,
  studentId: true,
  phone: true,
  runningDateTime: true,
  location: true,
  maxParticipants: true,
  distance: true,
  duration: true,
  chatLink: true,
});

export const insertAdvertisementSchema = createInsertSchema(advertisements).pick({
  companyName: true,
  representativeName: true,
  phone: true,
  email: true,
});

export type InsertRunningSession = z.infer<typeof insertRunningSessionSchema>;
export type RunningSession = typeof runningSessions.$inferSelect;

export type InsertAdvertisement = z.infer<typeof insertAdvertisementSchema>;
export type Advertisement = typeof advertisements.$inferSelect;
