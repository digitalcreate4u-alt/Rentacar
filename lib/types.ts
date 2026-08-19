export type Role = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  createdAt: string;
}

export type SafeUser = Omit<User, "passwordHash">;

export interface SessionPayload {
  userId: string;
  exp: number;
}

export interface Car {
  id: string;
  brand: string;
  name: string;
  category: string;
  pricePerDay: number;
  seats: number;
  doors: number;
  transmission: string;
  fuel: string;
  imageTheme: string;
  accent: string;
  features: string[];
  description: string;
  rating: number;
  reviews: number;
  available: boolean;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  carId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

export interface DBShape {
  users: User[];
  cars: Car[];
  bookings: Booking[];
}