import { 
  type User, type InsertUser,
  type InternalUser, type InsertInternalUser,
  type Doctor, type InsertDoctor,
  type Customer, type InsertCustomer,
  type Order, type InsertOrder,
  type OrderItem, type InsertOrderItem,
  type Pharmacy, type InsertPharmacy,
  type PharmacyRequest, type InsertPharmacyRequest,
  type InsuranceCompany, type InsertInsuranceCompany
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Internal Users
  getInternalUsers(): Promise<InternalUser[]>;
  getInternalUser(id: string): Promise<InternalUser | undefined>;
  createInternalUser(user: InsertInternalUser): Promise<InternalUser>;
  updateInternalUser(id: string, user: Partial<InternalUser>): Promise<InternalUser | undefined>;
  deleteInternalUser(id: string): Promise<boolean>;

  // Doctors
  getDoctors(): Promise<Doctor[]>;
  getDoctor(id: string): Promise<Doctor | undefined>;
  createDoctor(doctor: InsertDoctor): Promise<Doctor>;
  updateDoctor(id: string, doctor: Partial<Doctor>): Promise<Doctor | undefined>;
  deleteDoctor(id: string): Promise<boolean>;

  // Customers
  getCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<Customer>): Promise<Customer | undefined>;
  deleteCustomer(id: string): Promise<boolean>;

  // Orders
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  updateOrder(id: string, order: Partial<Order>): Promise<Order | undefined>;
  deleteOrder(id: string): Promise<boolean>;

  // Pharmacy
  getPharmacyItems(): Promise<Pharmacy[]>;
  getPharmacyItem(id: string): Promise<Pharmacy | undefined>;
  createPharmacyItem(item: InsertPharmacy): Promise<Pharmacy>;
  updatePharmacyItem(id: string, item: Partial<Pharmacy>): Promise<Pharmacy | undefined>;
  deletePharmacyItem(id: string): Promise<boolean>;

  // Pharmacy Requests
  getPharmacyRequests(): Promise<PharmacyRequest[]>;
  getPharmacyRequest(id: string): Promise<PharmacyRequest | undefined>;
  createPharmacyRequest(request: InsertPharmacyRequest): Promise<PharmacyRequest>;
  updatePharmacyRequest(id: string, request: Partial<PharmacyRequest>): Promise<PharmacyRequest | undefined>;
  deletePharmacyRequest(id: string): Promise<boolean>;

  // Insurance Companies
  getInsuranceCompanies(): Promise<InsuranceCompany[]>;
  getInsuranceCompany(id: string): Promise<InsuranceCompany | undefined>;
  createInsuranceCompany(company: InsertInsuranceCompany): Promise<InsuranceCompany>;
  updateInsuranceCompany(id: string, company: Partial<InsuranceCompany>): Promise<InsuranceCompany | undefined>;
  deleteInsuranceCompany(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private internalUsers: Map<string, InternalUser>;
  private doctors: Map<string, Doctor>;
  private customers: Map<string, Customer>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;
  private pharmacyItems: Map<string, Pharmacy>;
  private pharmacyRequests: Map<string, PharmacyRequest>;
  private insuranceCompanies: Map<string, InsuranceCompany>;

  constructor() {
    this.users = new Map();
    this.internalUsers = new Map();
    this.doctors = new Map();
    this.customers = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.pharmacyItems = new Map();
    this.pharmacyRequests = new Map();
    this.insuranceCompanies = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed Internal Users
    const internalUser1: InternalUser = {
      id: randomUUID(),
      name: "Ali Ahmed",
      email: "ali.ahmed@mediq.com",
      role: "Administrator",
      department: "IT",
      status: "active",
      createdAt: new Date(),
    };
    this.internalUsers.set(internalUser1.id, internalUser1);

    const internalUser2: InternalUser = {
      id: randomUUID(),
      name: "Shaalimar Khan",
      email: "shaalimar@mediq.com",
      role: "Doctor",
      department: "Cardiology",
      status: "active",
      createdAt: new Date(),
    };
    this.internalUsers.set(internalUser2.id, internalUser2);

    const internalUser3: InternalUser = {
      id: randomUUID(),
      name: "Antrikish Patel",
      email: "antrikish@mediq.com",
      role: "Staff",
      department: "Laboratory",
      status: "inactive",
      createdAt: new Date(),
    };
    this.internalUsers.set(internalUser3.id, internalUser3);

    // Seed Doctors
    const doctor1: Doctor = {
      id: randomUUID(),
      name: "Dr. Zioauldin Ahmed",
      email: "zioauldin@mediq.com",
      phone: "+923435555555",
      licenseNumber: "HUJ-2627",
      specialties: ["General Physician", "Heart Specialist"],
      city: "Karachi",
      status: "enabled",
      fee: "2500.00",
      availability: null,
    };
    this.doctors.set(doctor1.id, doctor1);

    const doctor2: Doctor = {
      id: randomUUID(),
      name: "Dr. Rashid",
      email: "rashid@mediq.com",
      phone: "+9220817463",
      licenseNumber: "1223",
      specialties: ["General Physician", "Orthopedic", "Paeds"],
      city: "Karachi",
      status: "enabled",
      fee: "3000.00",
      availability: null,
    };
    this.doctors.set(doctor2.id, doctor2);

    const doctor3: Doctor = {
      id: randomUUID(),
      name: "Dr. Rohit",
      email: "rohit@mediq.com",
      phone: "+923350414419",
      licenseNumber: "TYrgorl",
      specialties: ["General Physician", "Heart Specialist", "Orthopedic", "Surgeon", "Paeds"],
      city: "Karachi",
      status: "enabled",
      fee: "3500.00",
      availability: null,
    };
    this.doctors.set(doctor3.id, doctor3);

    // Seed Customers
    const customer1: Customer = {
      id: randomUUID(),
      name: "Ali Ahmed",
      email: "ali.customer@example.com",
      phone: "+923333333333",
      gender: "male",
      age: 35,
      city: "Karachi",
      address: "Visit - agha. Pretty Quarters Karachi, Karachi city, Sindh Agha, Pakistan",
      insuranceProvider: "EFU",
      corporateId: null,
      status: "active",
    };
    this.customers.set(customer1.id, customer1);

    const customer2: Customer = {
      id: randomUUID(),
      name: "Shaalimar Khan",
      email: "shaalimar.customer@example.com",
      phone: "+923444444444",
      gender: "female",
      age: 28,
      city: "Karachi",
      address: "Defence Housing Authority, Karachi",
      insuranceProvider: null,
      corporateId: null,
      status: "active",
    };
    this.customers.set(customer2.id, customer2);

    const customer3: Customer = {
      id: randomUUID(),
      name: "Antrikish Patel",
      email: "antrikish.customer@example.com",
      phone: "+923555555555",
      gender: "male",
      age: 42,
      city: "Lahore",
      address: "Model Town, Lahore",
      insuranceProvider: "Allianz",
      corporateId: null,
      status: "active",
    };
    this.customers.set(customer3.id, customer3);

    // Seed Orders
    const order1: Order = {
      id: randomUUID(),
      orderNumber: "ORD-2024-001",
      customerId: customer1.id,
      customerName: customer1.name,
      customerPhone: customer1.phone,
      serviceType: "Laboratory Service",
      city: customer1.city!,
      amount: "1000.00",
      discount: "0.00",
      status: "confirmed",
      paymentStatus: "pending",
      paymentMethod: "Cash on delivery (COD)",
      createdAt: new Date("2024-04-30T14:30:00"),
      scheduledAt: null,
      description: null,
      billingAddress: customer1.address,
    };
    this.orders.set(order1.id, order1);

    const order2: Order = {
      id: randomUUID(),
      orderNumber: "ORD-2024-002",
      customerId: customer2.id,
      customerName: customer2.name,
      customerPhone: customer2.phone,
      serviceType: "Doctor Consultation",
      city: customer2.city!,
      amount: "2500.00",
      discount: "0.00",
      status: "pending",
      paymentStatus: "pending",
      paymentMethod: "Credit Card",
      createdAt: new Date("2024-04-29T10:15:00"),
      scheduledAt: null,
      description: null,
      billingAddress: customer2.address,
    };
    this.orders.set(order2.id, order2);

    const order3: Order = {
      id: randomUUID(),
      orderNumber: "ORD-2024-003",
      customerId: customer3.id,
      customerName: customer3.name,
      customerPhone: customer3.phone,
      serviceType: "Pharmacy Order",
      city: customer3.city!,
      amount: "750.00",
      discount: "0.00",
      status: "completed",
      paymentStatus: "paid",
      paymentMethod: "Cash",
      createdAt: new Date("2024-04-28T16:45:00"),
      scheduledAt: null,
      description: null,
      billingAddress: customer3.address,
    };
    this.orders.set(order3.id, order3);

    // Seed Order Items for order1
    const orderItem1: OrderItem = {
      id: randomUUID(),
      orderId: order1.id,
      category: "Blood Test",
      service: "Complete blood count (CBC)",
      rate: "500.00",
      discount: "0.00",
      amount: "500.00",
    };
    this.orderItems.set(orderItem1.id, orderItem1);

    // Seed Pharmacy Items
    const pharmacy1: Pharmacy = {
      id: randomUUID(),
      name: "Panadol",
      description: "500mg Tablets",
      category: "Pain Relief",
      price: "85.00",
      stock: 240,
      status: "in_stock",
    };
    this.pharmacyItems.set(pharmacy1.id, pharmacy1);

    const pharmacy2: Pharmacy = {
      id: randomUUID(),
      name: "Surbex",
      description: "Vitamin B Complex",
      category: "Vitamins",
      price: "150.00",
      stock: 15,
      status: "low_stock",
    };
    this.pharmacyItems.set(pharmacy2.id, pharmacy2);

    const pharmacy3: Pharmacy = {
      id: randomUUID(),
      name: "Sofin",
      description: "Antibiotic Capsules",
      category: "Antibiotics",
      price: "250.00",
      stock: 0,
      status: "out_of_stock",
    };
    this.pharmacyItems.set(pharmacy3.id, pharmacy3);

    // Seed Pharmacy Requests
    const pharmRequest1: PharmacyRequest = {
      id: randomUUID(),
      requestNumber: "PH-2024-001",
      customerId: customer1.id,
      customerName: customer1.name,
      customerPhone: customer1.phone,
      medicines: [
        { name: "Panadol", quantity: 2, price: 85 },
        { name: "Surbex", quantity: 1, price: 150 }
      ],
      total: "320.00",
      status: "pending",
      prescriptionUrl: null,
      createdAt: new Date(),
    };
    this.pharmacyRequests.set(pharmRequest1.id, pharmRequest1);

    const pharmRequest2: PharmacyRequest = {
      id: randomUUID(),
      requestNumber: "PH-2024-002",
      customerId: customer2.id,
      customerName: customer2.name,
      customerPhone: customer2.phone,
      medicines: [
        { name: "Sofin", quantity: 1, price: 250 }
      ],
      total: "250.00",
      status: "out_of_stock",
      prescriptionUrl: null,
      createdAt: new Date(),
    };
    this.pharmacyRequests.set(pharmRequest2.id, pharmRequest2);

    // Seed Insurance Companies
    const insurance1: InsuranceCompany = {
      id: randomUUID(),
      name: "EFU",
      country: "Pakistan",
      contactPerson: "Ali",
      contactNumber: "301233578",
      contactEmail: "EFU@gmail.com",
      validTill: new Date("2023-04-30"),
      status: "active",
    };
    this.insuranceCompanies.set(insurance1.id, insurance1);

    const insurance2: InsuranceCompany = {
      id: randomUUID(),
      name: "State Life Insurance",
      country: "Pakistan",
      contactPerson: "Ali",
      contactNumber: "333713713",
      contactEmail: "StateLife@gmail.com",
      validTill: new Date("2023-04-30"),
      status: "active",
    };
    this.insuranceCompanies.set(insurance2.id, insurance2);

    const insurance3: InsuranceCompany = {
      id: randomUUID(),
      name: "Allianz Insurance",
      country: "Pakistan",
      contactPerson: "Allianz Insurance",
      contactNumber: "1111111111",
      contactEmail: "Allianz@mediq.com",
      validTill: new Date("2023-04-23"),
      status: "active",
    };
    this.insuranceCompanies.set(insurance3.id, insurance3);

    const insurance4: InsuranceCompany = {
      id: randomUUID(),
      name: "Allianz EFU Health Insurance Ltd",
      country: "Pakistan",
      contactPerson: "Allianz EFU admin",
      contactNumber: "3452453455",
      contactEmail: "AllianzE@mediq.com",
      validTill: new Date("2024-05-22"),
      status: "active",
    };
    this.insuranceCompanies.set(insurance4.id, insurance4);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Internal Users methods
  async getInternalUsers(): Promise<InternalUser[]> {
    return Array.from(this.internalUsers.values());
  }

  async getInternalUser(id: string): Promise<InternalUser | undefined> {
    return this.internalUsers.get(id);
  }

  async createInternalUser(insertUser: InsertInternalUser): Promise<InternalUser> {
    const id = randomUUID();
    const user: InternalUser = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      status: insertUser.status || 'active',
      department: insertUser.department || null
    };
    this.internalUsers.set(id, user);
    return user;
  }

  async updateInternalUser(id: string, updateData: Partial<InternalUser>): Promise<InternalUser | undefined> {
    const user = this.internalUsers.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updateData };
    this.internalUsers.set(id, updatedUser);
    return updatedUser;
  }

  async deleteInternalUser(id: string): Promise<boolean> {
    return this.internalUsers.delete(id);
  }

  // Doctors methods
  async getDoctors(): Promise<Doctor[]> {
    return Array.from(this.doctors.values());
  }

  async getDoctor(id: string): Promise<Doctor | undefined> {
    return this.doctors.get(id);
  }

  async createDoctor(insertDoctor: InsertDoctor): Promise<Doctor> {
    const id = randomUUID();
    const doctor: Doctor = { 
      ...insertDoctor, 
      id,
      status: insertDoctor.status || 'enabled',
      email: insertDoctor.email || null,
      phone: insertDoctor.phone || null,
      specialties: insertDoctor.specialties || null,
      fee: insertDoctor.fee || null,
      availability: insertDoctor.availability || null
    };
    this.doctors.set(id, doctor);
    return doctor;
  }

  async updateDoctor(id: string, updateData: Partial<Doctor>): Promise<Doctor | undefined> {
    const doctor = this.doctors.get(id);
    if (!doctor) return undefined;
    
    const updatedDoctor = { ...doctor, ...updateData };
    this.doctors.set(id, updatedDoctor);
    return updatedDoctor;
  }

  async deleteDoctor(id: string): Promise<boolean> {
    return this.doctors.delete(id);
  }

  // Customers methods
  async getCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { 
      ...insertCustomer, 
      id,
      status: insertCustomer.status || 'active',
      email: insertCustomer.email || null,
      city: insertCustomer.city || null,
      address: insertCustomer.address || null,
      gender: insertCustomer.gender || null,
      age: insertCustomer.age || null,
      insuranceProvider: insertCustomer.insuranceProvider || null,
      corporateId: insertCustomer.corporateId || null
    };
    this.customers.set(id, customer);
    return customer;
  }

  async updateCustomer(id: string, updateData: Partial<Customer>): Promise<Customer | undefined> {
    const customer = this.customers.get(id);
    if (!customer) return undefined;
    
    const updatedCustomer = { ...customer, ...updateData };
    this.customers.set(id, updatedCustomer);
    return updatedCustomer;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  // Orders methods
  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date(),
      status: insertOrder.status || 'pending',
      paymentStatus: insertOrder.paymentStatus || 'pending',
      description: insertOrder.description || null,
      scheduledAt: insertOrder.scheduledAt || null,
      billingAddress: insertOrder.billingAddress || null,
      paymentMethod: insertOrder.paymentMethod || null,
      discount: insertOrder.discount || '0'
    };
    this.orders.set(id, order);
    return order;
  }

  async createOrderItem(insertItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const item: OrderItem = { 
      ...insertItem, 
      id,
      discount: insertItem.discount || '0'
    };
    this.orderItems.set(id, item);
    return item;
  }

  async updateOrder(id: string, updateData: Partial<Order>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updatedOrder = { ...order, ...updateData };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async deleteOrder(id: string): Promise<boolean> {
    return this.orders.delete(id);
  }

  // Pharmacy methods
  async getPharmacyItems(): Promise<Pharmacy[]> {
    return Array.from(this.pharmacyItems.values());
  }

  async getPharmacyItem(id: string): Promise<Pharmacy | undefined> {
    return this.pharmacyItems.get(id);
  }

  async createPharmacyItem(insertItem: InsertPharmacy): Promise<Pharmacy> {
    const id = randomUUID();
    const item: Pharmacy = { 
      ...insertItem, 
      id,
      description: insertItem.description || null,
      status: insertItem.status || 'in_stock',
      stock: insertItem.stock || 0
    };
    this.pharmacyItems.set(id, item);
    return item;
  }

  async updatePharmacyItem(id: string, updateData: Partial<Pharmacy>): Promise<Pharmacy | undefined> {
    const item = this.pharmacyItems.get(id);
    if (!item) return undefined;
    
    const updatedItem = { ...item, ...updateData };
    this.pharmacyItems.set(id, updatedItem);
    return updatedItem;
  }

  async deletePharmacyItem(id: string): Promise<boolean> {
    return this.pharmacyItems.delete(id);
  }

  // Pharmacy Requests methods
  async getPharmacyRequests(): Promise<PharmacyRequest[]> {
    return Array.from(this.pharmacyRequests.values());
  }

  async getPharmacyRequest(id: string): Promise<PharmacyRequest | undefined> {
    return this.pharmacyRequests.get(id);
  }

  async createPharmacyRequest(insertRequest: InsertPharmacyRequest): Promise<PharmacyRequest> {
    const id = randomUUID();
    const request: PharmacyRequest = { 
      ...insertRequest, 
      id, 
      createdAt: new Date(),
      status: insertRequest.status || 'pending',
      prescriptionUrl: insertRequest.prescriptionUrl || null
    };
    this.pharmacyRequests.set(id, request);
    return request;
  }

  async updatePharmacyRequest(id: string, updateData: Partial<PharmacyRequest>): Promise<PharmacyRequest | undefined> {
    const request = this.pharmacyRequests.get(id);
    if (!request) return undefined;
    
    const updatedRequest = { ...request, ...updateData };
    this.pharmacyRequests.set(id, updatedRequest);
    return updatedRequest;
  }

  async deletePharmacyRequest(id: string): Promise<boolean> {
    return this.pharmacyRequests.delete(id);
  }

  // Insurance Companies methods
  async getInsuranceCompanies(): Promise<InsuranceCompany[]> {
    return Array.from(this.insuranceCompanies.values());
  }

  async getInsuranceCompany(id: string): Promise<InsuranceCompany | undefined> {
    return this.insuranceCompanies.get(id);
  }

  async createInsuranceCompany(insertCompany: InsertInsuranceCompany): Promise<InsuranceCompany> {
    const id = randomUUID();
    const company: InsuranceCompany = { 
      ...insertCompany, 
      id,
      status: insertCompany.status || 'active',
      country: insertCompany.country || 'Pakistan',
      contactPerson: insertCompany.contactPerson || null,
      contactNumber: insertCompany.contactNumber || null,
      contactEmail: insertCompany.contactEmail || null,
      validTill: insertCompany.validTill || null
    };
    this.insuranceCompanies.set(id, company);
    return company;
  }

  async updateInsuranceCompany(id: string, updateData: Partial<InsuranceCompany>): Promise<InsuranceCompany | undefined> {
    const company = this.insuranceCompanies.get(id);
    if (!company) return undefined;
    
    const updatedCompany = { ...company, ...updateData };
    this.insuranceCompanies.set(id, updatedCompany);
    return updatedCompany;
  }

  async deleteInsuranceCompany(id: string): Promise<boolean> {
    return this.insuranceCompanies.delete(id);
  }
}

export const storage = new MemStorage();
