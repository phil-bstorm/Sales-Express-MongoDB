import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./database/index.js";
import { saleModel } from "./database/entities/sale.entity.js";

const salesData = [
  {
    client_name: "Alice Dupont",
    client_email: "alice.dupont@example.com",
    amount: 120.0,
    products: [
      { product_id: "PROD-001", price: 100.0, tva: 20.0, category: "Electronics" }
    ]
  },
  {
    client_name: "Bob Martin",
    client_email: "bob.martin@example.com",
    amount: 45.0,
    products: [
      { product_id: "PROD-002", price: 20.0, tva: 2.5, category: "Books" },
      { product_id: "PROD-003", price: 20.0, tva: 2.5, category: "Books" }
    ]
  },
  {
    client_name: "Charlie Leroy",
    client_email: "charlie.leroy@example.com",
    amount: 350.0,
    products: [
      { product_id: "PROD-004", price: 300.0, tva: 50.0, category: "Home Appliances" }
    ]
  },
  {
    client_name: "Alice Dupont",
    client_email: "alice.dupont@example.com",
    amount: 15.0,
    products: [
      { product_id: "PROD-005", price: 12.0, tva: 3.0, category: "Food" }
    ]
  },
  {
    client_name: "David Moreau",
    client_email: "david.moreau@example.com",
    amount: 90.0,
    products: [
      { product_id: "PROD-006", price: 50.0, tva: 10.0, category: "Clothing" },
      { product_id: "PROD-007", price: 25.0, tva: 5.0, category: "Clothing" }
    ]
  },
  {
    client_name: "Emma Blanc",
    client_email: "emma.blanc@example.com",
    amount: 210.0,
    products: [
      { product_id: "PROD-008", price: 200.0, tva: 10.0, category: "Electronics" }
    ]
  }
];

const seedDatabase = async () => {
  try {
    console.log("Connecting to database...");
    await connectDB();
    
    console.log("Clearing existing sales...");
    await saleModel.deleteMany({});
    
    console.log("Inserting new sales data...");
    await saleModel.insertMany(salesData);
    
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding the database:", error);
  } finally {
    console.log("Closing database connection...");
    await mongoose.disconnect();
    process.exit(0);
  }
};

seedDatabase();
