const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "server", ".env") });
const mongoose = require("./server/node_modules/mongoose");
const Product = require("./server/models/Product");

const products = [
  {
    name: "Acoustic Aura Headphones",
    description: "Experience pristine studio sound with ultra-soft memory foam earcups and active hybrid noise canceling. Perfect for focused work or immersive listening.",
    price: 199.99,
    image: "/images/headphones.png",
    category: "Audio",
    stock: 25
  },
  {
    name: "Chronos Active Smartwatch",
    description: "Track your health metrics, get push notifications, and navigate via GPS with an elegant circular dial watch offering 7-day battery life and high-end display.",
    price: 149.50,
    image: "/images/smartwatch.png",
    category: "Wearables",
    stock: 15
  },
  {
    name: "Vortex Mechanical Keyboard",
    description: "An elegant hot-swappable mechanical gaming keyboard featuring premium tactile switches, customizable RGB backlighting, and dynamic sound dampening foam.",
    price: 119.00,
    image: "/images/keyboard.png",
    category: "Keyboards",
    stock: 10
  },
  {
    name: "Urban Nomadic Backpack",
    description: "Weather-resistant minimalist commute backpack with a padded laptop compartment, hidden security pockets, and structured lightweight build.",
    price: 79.99,
    image: "/images/backpack.png",
    category: "Gear",
    stock: 30
  },
  {
    name: "Artisan Pour-Over Station",
    description: "Includes a thermal glass carafe, double-walled micro-mesh stainless steel filter, and solid oak handle mount for creating custom specialty coffee.",
    price: 49.00,
    image: "/images/coffeemaker.png",
    category: "Kitchen",
    stock: 12
  }
];

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in the dotenv configuration file!");
    }
    console.log("Connecting to MongoDB at " + mongoURI);
    await mongoose.connect(mongoURI);
    console.log("Connected. Clearing existing products...");
    await Product.deleteMany({});
    console.log("Seeding products...");
    const createdProducts = await Product.create(products);
    console.log(`Seeded ${createdProducts.length} products successfully!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
