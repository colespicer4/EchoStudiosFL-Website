import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

// Package pricing configuration
const PACKAGE_PRICES = {
  starter: { basePrice: 500, sessionPrice: 500 },
  professional: { basePrice: 800, sessionPrice: 800 },
  enterprise: { basePrice: 1200, sessionPrice: 1200 },
};

const ADD_ON_PRICES = {
  "social-clips": 200,
  "thumbnails": 150,
  "transcription": 100,
  "rush-delivery": 300,
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Calculate package pricing
  app.post("/api/calculate-price", (req, res) => {
    try {
      const { packageType, sessionCount, addOns } = req.body;
      
      const pkg = PACKAGE_PRICES[packageType as keyof typeof PACKAGE_PRICES];
      if (!pkg) {
        return res.status(400).json({ error: "Invalid package type" });
      }

      const baseTotal = pkg.sessionPrice * sessionCount;
      const addOnsTotal = (addOns || []).reduce((sum: number, addOn: string) => {
        return sum + (ADD_ON_PRICES[addOn as keyof typeof ADD_ON_PRICES] || 0);
      }, 0);

      const total = baseTotal + addOnsTotal;

      res.json({ total, breakdown: { base: baseTotal, addOns: addOnsTotal } });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate price" });
    }
  });

  // Create a new booking
  app.post("/api/bookings", async (req, res) => {
    try {
      const result = insertBookingSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const booking = await storage.createBooking(result.data);
      res.status(201).json(booking);
    } catch (error) {
      console.error("Error creating booking:", error);
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  // Get all bookings (admin use)
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  return httpServer;
}
