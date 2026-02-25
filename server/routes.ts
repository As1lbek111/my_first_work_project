import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import jwt from "jsonwebtoken";

// Use environment variable or default secret for JWT
const JWT_SECRET = process.env.SESSION_SECRET || "super-secret-key-12345";

// Helper for sending email notification (simulated with nodemailer or just log)
function sendEmailNotification(appointment: any) {
  // In a real app we'd use nodemailer configured via ENV.
  console.log(`[Email Notification] New appointment booked by ${appointment.fullName} for ${appointment.service} on ${appointment.date} at ${appointment.time}.`);
}

// Admin middleware
function requireAdmin(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or invalid authorization header" });
  }

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // AUTH
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      
      const user = await storage.getUserByUsername(input.username);
      
      if (!user || user.password !== input.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1d' });
      res.json({ token });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.auth.verify.path, requireAdmin, (req, res) => {
    res.json({ success: true });
  });

  // PUBLIC APPOINTMENTS API
  app.post(api.appointments.create.path, async (req, res) => {
    try {
      const input = api.appointments.create.input.parse(req.body);
      const appointment = await storage.createAppointment(input);
      
      sendEmailNotification(appointment);
      
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // ADMIN APPOINTMENTS API
  app.get(api.appointments.list.path, requireAdmin, async (req, res) => {
    const list = await storage.getAppointments();
    res.json(list);
  });

  app.patch(api.appointments.updateStatus.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      if (status !== "pending" && status !== "completed") {
        return res.status(400).json({ message: "Invalid status" });
      }
      
      const updated = await storage.updateAppointmentStatus(id, status);
      if (!updated) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.appointments.delete.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const deleted = await storage.deleteAppointment(id);
      if (!deleted) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      res.status(204).end();
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed Admin if doesn't exist
  try {
    const admin = await storage.getUserByUsername("admin");
    if (!admin) {
      await storage.createUser({ username: "admin", password: "password123" });
    }
  } catch (err) {
    console.error("Error seeding admin", err);
  }

  // Seed sample appointments
  try {
    const appointments = await storage.getAppointments();
    if (appointments.length === 0) {
      await storage.createAppointment({
        fullName: "John Doe",
        phone: "555-0199",
        email: "john@example.com",
        service: "Teeth Cleaning",
        date: "2025-05-15",
        time: "10:00 AM",
        notes: "First time visit",
      });
      await storage.createAppointment({
        fullName: "Jane Smith",
        phone: "555-0200",
        email: "jane@example.com",
        service: "Whitening",
        date: "2025-05-16",
        time: "2:00 PM",
        notes: "Requested a sensitive treatment",
      });
    }
  } catch (err) {
    console.error("Error seeding appointments", err);
  }

  return httpServer;
}