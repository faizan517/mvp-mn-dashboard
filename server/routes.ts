import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInternalUserSchema, insertDoctorSchema, insertOrderSchema, insertPharmacySchema, insertInsuranceCompanySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Internal Users routes
  app.get("/api/internal-users", async (req, res) => {
    const users = await storage.getInternalUsers();
    res.json(users);
  });

  app.get("/api/internal-users/:id", async (req, res) => {
    const user = await storage.getInternalUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  app.post("/api/internal-users", async (req, res) => {
    try {
      const userData = insertInternalUserSchema.parse(req.body);
      const user = await storage.createInternalUser(userData);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data" });
    }
  });

  app.patch("/api/internal-users/:id", async (req, res) => {
    const user = await storage.updateInternalUser(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  app.delete("/api/internal-users/:id", async (req, res) => {
    const deleted = await storage.deleteInternalUser(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).send();
  });

  // Doctors routes
  app.get("/api/doctors", async (req, res) => {
    const doctors = await storage.getDoctors();
    res.json(doctors);
  });

  app.get("/api/doctors/:id", async (req, res) => {
    const doctor = await storage.getDoctor(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  });

  app.post("/api/doctors", async (req, res) => {
    try {
      const doctorData = insertDoctorSchema.parse(req.body);
      const doctor = await storage.createDoctor(doctorData);
      res.status(201).json(doctor);
    } catch (error) {
      res.status(400).json({ message: "Invalid doctor data" });
    }
  });

  app.patch("/api/doctors/:id", async (req, res) => {
    const doctor = await storage.updateDoctor(req.params.id, req.body);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  });

  // Customers routes
  app.get("/api/customers", async (req, res) => {
    const customers = await storage.getCustomers();
    res.json(customers);
  });

  // Orders routes
  app.get("/api/orders", async (req, res) => {
    const orders = await storage.getOrders();
    res.json(orders);
  });

  app.get("/api/orders/:id", async (req, res) => {
    const order = await storage.getOrder(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    const items = await storage.getOrderItems(req.params.id);
    res.json({ ...order, items });
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ message: "Invalid order data" });
    }
  });

  app.patch("/api/orders/:id", async (req, res) => {
    const order = await storage.updateOrder(req.params.id, req.body);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  });

  // Pharmacy routes
  app.get("/api/pharmacy", async (req, res) => {
    const items = await storage.getPharmacyItems();
    res.json(items);
  });

  app.get("/api/pharmacy-requests", async (req, res) => {
    const requests = await storage.getPharmacyRequests();
    res.json(requests);
  });

  app.post("/api/pharmacy", async (req, res) => {
    try {
      const itemData = insertPharmacySchema.parse(req.body);
      const item = await storage.createPharmacyItem(itemData);
      res.status(201).json(item);
    } catch (error) {
      res.status(400).json({ message: "Invalid pharmacy item data" });
    }
  });

  // Insurance routes
  app.get("/api/insurance", async (req, res) => {
    const companies = await storage.getInsuranceCompanies();
    res.json(companies);
  });

  app.post("/api/insurance", async (req, res) => {
    try {
      const companyData = insertInsuranceCompanySchema.parse(req.body);
      const company = await storage.createInsuranceCompany(companyData);
      res.status(201).json(company);
    } catch (error) {
      res.status(400).json({ message: "Invalid insurance company data" });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard-stats", async (req, res) => {
    const doctors = await storage.getDoctors();
    const customers = await storage.getCustomers();
    const orders = await storage.getOrders();
    
    const todayOrders = orders.filter(order => {
      const orderDate = new Date(order.createdAt!);
      const today = new Date();
      return orderDate.toDateString() === today.toDateString();
    });

    const pendingRequests = await storage.getPharmacyRequests();
    const pending = pendingRequests.filter(req => req.status === 'pending');

    const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.amount), 0);

    res.json({
      activeDoctors: doctors.filter(d => d.status === 'enabled').length,
      totalCustomers: customers.length,
      ordersToday: todayOrders.length,
      revenue: totalRevenue,
      pendingRequests: pending.length,
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
