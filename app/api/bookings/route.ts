import { NextRequest, NextResponse } from "next/server";
import { createBooking, findCarById, getBookingsForUser } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";
import type { Booking } from "@/lib/types";

const DAY_MS = 24 * 60 * 60 * 1000;

function datesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  return new Date(aStart) <= new Date(bEnd) && new Date(bStart) <= new Date(aEnd);
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  const bookings = getBookingsForUser(user.id);
  const enriched = bookings.map((b) => {
    const car = findCarById(b.carId);
    return { ...b, car: car ?? null };
  });
  return NextResponse.json({ bookings: enriched });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  let body: { carId?: string; startDate?: string; endDate?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const carId = body.carId;
  const start = body.startDate;
  const end = body.endDate;

  if (!carId || !start || !end) {
    return NextResponse.json({ error: "Car, start date and end date are required." }, { status: 400 });
  }

  const car = findCarById(carId);
  if (!car || !car.available) {
    return NextResponse.json({ error: "This car is not available." }, { status: 400 });
  }

  const startDate = new Date(start);
  const endDate = new Date(end);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return NextResponse.json({ error: "Invalid dates." }, { status: 400 });
  }
  if (endDate <= startDate) {
    return NextResponse.json({ error: "End date must be after start date." }, { status: 400 });
  }
  if (startDate < new Date(new Date().toDateString())) {
    return NextResponse.json({ error: "Start date cannot be in the past." }, { status: 400 });
  }

  const isoStart = startDate.toISOString().slice(0, 10);
  const isoEnd = endDate.toISOString().slice(0, 10);

  const conflict = getBookingsForUser(user.id).some(
    (b: Booking) =>
      b.carId === carId &&
      b.status !== "cancelled" &&
      datesOverlap(isoStart, isoEnd, b.startDate, b.endDate),
  );
  if (conflict) {
    return NextResponse.json({ error: "This car is already booked for those dates." }, { status: 409 });
  }

  const totalDays = Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / DAY_MS));
  const totalPrice = totalDays * car.pricePerDay;

  const booking = createBooking({
    carId,
    userId: user.id,
    startDate: isoStart,
    endDate: isoEnd,
    totalDays,
    totalPrice,
    status: "confirmed",
  });

  return NextResponse.json({ booking: { ...booking, car } }, { status: 201 });
}