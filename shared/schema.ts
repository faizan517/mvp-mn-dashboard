import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Internal Users table
export const internalUsers = pgTable("internal_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  role: text("role").notNull(),
  department: text("department"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Doctors table
export const doctors = pgTable("doctors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  licenseNumber: text("license_number").notNull(),
  specialties: text("specialties").array(),
  city: text("city").notNull(),
  status: text("status").notNull().default("enabled"),
  fee: decimal("fee", { precision: 10, scale: 2 }),
  availability: jsonb("availability"),
});

// Customers table
export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone").notNull(),
  gender: text("gender"),
  age: integer("age"),
  city: text("city"),
  address: text("address"),
  insuranceProvider: text("insurance_provider"),
  corporateId: varchar("corporate_id"),
  status: text("status").notNull().default("active"),
});

// Orders table
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: text("order_number").notNull().unique(),
  customerId: varchar("customer_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  serviceType: text("service_type").notNull(),
  city: text("city").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  discount: decimal("discount", { precision: 10, scale: 2 }).default("0"),
  status: text("status").notNull().default("pending"),
  paymentStatus: text("payment_status").notNull().default("pending"),
  paymentMethod: text("payment_method"),
  createdAt: timestamp("created_at").defaultNow(),
  scheduledAt: timestamp("scheduled_at"),
  description: text("description"),
  billingAddress: text("billing_address"),
});

// Order Items table
export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  category: text("category").notNull(),
  service: text("service").notNull(),
  rate: decimal("rate", { precision: 10, scale: 2 }).notNull(),
  discount: decimal("discount", { precision: 10, scale: 2 }).default("0"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
});

// Pharmacy table
export const pharmacy = pgTable("pharmacy", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  stock: integer("stock").notNull().default(0),
  status: text("status").notNull().default("in_stock"),
});

// Pharmacy Requests table
export const pharmacyRequests = pgTable("pharmacy_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  requestNumber: text("request_number").notNull().unique(),
  customerId: varchar("customer_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  medicines: jsonb("medicines").notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  prescriptionUrl: text("prescription_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insurance Companies table
export const insuranceCompanies = pgTable("insurance_companies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  country: text("country").notNull().default("Pakistan"),
  contactPerson: text("contact_person"),
  contactNumber: text("contact_number"),
  contactEmail: text("contact_email"),
  validTill: timestamp("valid_till"),
  status: text("status").notNull().default("active"),
});

// Insert schemas
export const insertInternalUserSchema = createInsertSchema(internalUsers).omit({
  id: true,
  createdAt: true,
});

export const insertDoctorSchema = createInsertSchema(doctors).omit({
  id: true,
});

export const insertCustomerSchema = createInsertSchema(customers).omit({
  id: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
});

export const insertOrderItemSchema = createInsertSchema(orderItems).omit({
  id: true,
});

export const insertPharmacySchema = createInsertSchema(pharmacy).omit({
  id: true,
});

export const insertPharmacyRequestSchema = createInsertSchema(pharmacyRequests).omit({
  id: true,
  createdAt: true,
});

export const insertInsuranceCompanySchema = createInsertSchema(insuranceCompanies).omit({
  id: true,
});

// Types
export type InsertInternalUser = z.infer<typeof insertInternalUserSchema>;
export type InternalUser = typeof internalUsers.$inferSelect;

export type InsertDoctor = z.infer<typeof insertDoctorSchema>;
export type Doctor = typeof doctors.$inferSelect;

export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Customer = typeof customers.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
export type OrderItem = typeof orderItems.$inferSelect;

export type InsertPharmacy = z.infer<typeof insertPharmacySchema>;
export type Pharmacy = typeof pharmacy.$inferSelect;

export type InsertPharmacyRequest = z.infer<typeof insertPharmacyRequestSchema>;
export type PharmacyRequest = typeof pharmacyRequests.$inferSelect;

export type InsertInsuranceCompany = z.infer<typeof insertInsuranceCompanySchema>;
export type InsuranceCompany = typeof insuranceCompanies.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});
