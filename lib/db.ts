import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Booking, Car, DBShape, User } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const dbFile = path.join(dataDir, "db.json");

function seedCars(): Car[] {
  return [
    {
      id: "car-bmw-m4",
      brand: "BMW",
      name: "M4 Competition",
      category: "Sports",
      pricePerDay: 420,
      seats: 4,
      doors: 2,
      transmission: "Automatic",
      fuel: "Petrol",
      imageTheme: "from-sky-500 via-blue-600 to-indigo-700",
      accent: "#38bdf8",
      features: ["500 HP", "0–100 in 3.9s", "Adaptive M Suspension", "Apple CarPlay", "Panoramic Display", "Harman Kardon"],
      description:
        "A pure driving machine. The M4 Competition blends brutal turbocharged power with everyday luxury, tearing up highways and carving corners alike.",
      rating: 4.9,
      reviews: 214,
      available: true,
    },
    {
      id: "car-lambo-huracan",
      brand: "Lamborghini",
      name: "Huracán EVO",
      category: "Supercar",
      pricePerDay: 1800,
      seats: 2,
      doors: 2,
      transmission: "Automatic",
      fuel: "Petrol",
      imageTheme: "from-amber-400 via-orange-500 to-red-600",
      accent: "#f59e0b",
      features: ["640 HP", "V10 Engine", "0–100 in 2.9s", "Launch Control", "Carbon Ceramic Brakes", "Infotainment"],
      description:
        "A raging bull with a naturally-aspirated V10 soundtrack. The Huracán EVO is drama, beauty, and blistering pace in one sculpted silhouette.",
      rating: 5.0,
      reviews: 96,
      available: true,
    },
    {
      id: "car-tesla-model-s",
      brand: "Tesla",
      name: "Model S Plaid",
      category: "Electric",
      pricePerDay: 750,
      seats: 5,
      doors: 4,
      transmission: "Automatic",
      fuel: "Electric",
      imageTheme: "from-slate-600 via-slate-700 to-slate-900",
      accent: "#94a3b8",
      features: ["1020 HP", "0–100 in 2.1s", "Autopilot", "Yoke Steering", "Tri-Motor AWD", "17″ Touchscreen"],
      description:
        "The fastest production sedan on Earth. Plaid-mode acceleration with full-electric efficiency and cutting-edge autonomous features.",
      rating: 4.8,
      reviews: 342,
      available: true,
    },
    {
      id: "car-range-velar",
      brand: "Range Rover",
      name: "Velar R-Dynamic",
      category: "SUV",
      pricePerDay: 520,
      seats: 5,
      doors: 5,
      transmission: "Automatic",
      fuel: "Hybrid",
      imageTheme: "from-emerald-400 via-teal-500 to-cyan-600",
      accent: "#10b981",
      features: ["Luxury Interior", "Air Suspension", "Meridian Sound", "Terrain Response", "Panoramic Roof", "Wireless Charging"],
      description:
        "Reduced to its essentials: a minimalist, modern luxury SUV that glides over anything, wrapped in the finest cabin in its class.",
      rating: 4.7,
      reviews: 189,
      available: true,
    },
    {
      id: "car-porsche-911",
      brand: "Porsche",
      name: "911 Carrera S",
      category: "Sports",
      pricePerDay: 980,
      seats: 4,
      doors: 2,
      transmission: "Automatic",
      fuel: "Petrol",
      imageTheme: "from-rose-400 via-pink-500 to-fuchsia-600",
      accent: "#f43f5e",
      features: ["443 HP", "Rear Engine", "PDK Transmission", "Sport Chrono", "Bose Surround", "LED Matrix"],
      description:
        "The icon, perfected. Rear-engine balance, telepathic steering, and a sound that defines a generation of sports cars.",
      rating: 4.9,
      reviews: 451,
      available: true,
    },
    {
      id: "car-mercedes-g63",
      brand: "Mercedes-AMG",
      name: "G 63 AMG",
      category: "SUV",
      pricePerDay: 1150,
      seats: 5,
      doors: 5,
      transmission: "Automatic",
      fuel: "Petrol",
      imageTheme: "from-lime-400 via-green-500 to-emerald-700",
      accent: "#84cc16",
      features: ["577 HP", "V8 Biturbo", "Three Locking Diffs", "Burmester Sound", "Nappa Leather", "AMG Ride Control"],
      description:
        "A legend in boxy form. Brutal V8 power, go-anywhere capability, and a presence that stops traffic everywhere it goes.",
      rating: 4.8,
      reviews: 167,
      available: true,
    },
    {
      id: "car-bentley-continental",
      brand: "Bentley",
      name: "Continental GT",
      category: "Grand Tourer",
      pricePerDay: 1600,
      seats: 4,
      doors: 2,
      transmission: "Automatic",
      fuel: "Petrol",
      imageTheme: "from-slate-300 via-slate-400 to-slate-600",
      accent: "#e2e8f0",
      features: ["W12 Engine", "650 HP", "Air Suspension", "Naim Audio", "Cabin Apportioning", "Rotating Display"],
      description:
        "Ultimate grand touring luxury. Handcrafted hide, quilted seats, and continent-crossing comfort with effortless pace.",
      rating: 4.9,
      reviews: 88,
      available: true,
    },
    {
      id: "car-audi-e-tron-gt",
      brand: "Audi",
      name: "e-tron GT",
      category: "Electric",
      pricePerDay: 680,
      seats: 4,
      doors: 4,
      transmission: "Automatic",
      fuel: "Electric",
      imageTheme: "from-violet-500 via-purple-600 to-indigo-700",
      accent: "#8b5cf6",
      features: ["522 HP", "Quattro AWD", "800V Charging", "Matrix LED", "Bang & Olufsen", "Carbon Roof"],
      description:
        "A GT with the soul of an RS. Low-slung, electric, and effortless — the e-tron GT is Audi's most striking statement.",
      rating: 4.7,
      reviews: 121,
      available: true,
    },
  ];
}

function getInitialDb(): DBShape {
  return { users: [], cars: seedCars(), bookings: [] };
}

function readDb(): DBShape {
  if (!fs.existsSync(dbFile)) return getInitialDb();
  try {
    return JSON.parse(fs.readFileSync(dbFile, "utf-8")) as DBShape;
  } catch {
    return getInitialDb();
  }
}

function persist(db: DBShape) {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(dbFile, JSON.stringify(db, null, 2), "utf-8");
}

function mutate(mutator: (db: DBShape) => void): DBShape {
  const db = readDb();
  mutator(db);
  persist(db);
  return db;
}

export function findUserByEmail(email: string): User | undefined {
  return readDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return readDb().users.find((u) => u.id === id);
}

export function createUser(name: string, email: string, passwordHash: string): User {
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    role: "user",
    createdAt: new Date().toISOString(),
  };
  mutate((db) => db.users.push(user));
  return user;
}

export function getCars(): Car[] {
  return readDb().cars;
}

export function findCarById(id: string): Car | undefined {
  return readDb().cars.find((c) => c.id === id);
}

export function getBookingsForUser(userId: string): Booking[] {
  return readDb()
    .bookings.filter((b) => b.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function findBookingById(id: string): Booking | undefined {
  return readDb().bookings.find((b) => b.id === id);
}

export function createBooking(booking: Omit<Booking, "id" | "createdAt">): Booking {
  const record: Booking = {
    ...booking,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  mutate((db) => db.bookings.push(record));
  return record;
}

export function updateBooking(id: string, patch: Partial<Booking>): Booking | undefined {
  let updated: Booking | undefined;
  mutate((db) => {
    const b = db.bookings.find((x) => x.id === id);
    if (b) {
      Object.assign(b, patch);
      updated = { ...b };
    }
  });
  return updated;
}