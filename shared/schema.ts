import { pgTable, text, serial, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Admin Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(), // hashed
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Appointments
export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  service: text("service").notNull(), // e.g., "Checkup", "Teeth Cleaning", "Whitening"
  date: text("date").notNull(),       // e.g., "YYYY-MM-DD"
  time: text("time").notNull(),       // e.g., "10:00 AM"
  notes: text("notes"),
  status: varchar("status", { enum: ["pending", "completed"] }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({ 
  id: true,
  status: true,
  createdAt: true 
});

export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

// Request types
export type CreateAppointmentRequest = InsertAppointment;
export type UpdateAppointmentStatusRequest = { status: "pending" | "completed" };

export type LoginRequest = z.infer<typeof insertUserSchema>;
export type LoginResponse = { token: string };
