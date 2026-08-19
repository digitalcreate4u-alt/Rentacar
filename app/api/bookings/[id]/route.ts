import { NextRequest, NextResponse } from "next/server";
import { findBookingById, findCarById, updateBooking } from "@/lib/db";
import { getCurrentUser } from "@/lib/current-user";

export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/bookings/[id]">) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const { id } = await ctx.params;
  const booking = findBookingById(id);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }
  if (booking.userId !== user.id && user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const status = body.status;
  if (status !== "cancelled" && status !== "confirmed") {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }
  if (booking.status === "cancelled") {
    return NextResponse.json({ error: "This booking is already cancelled." }, { status: 400 });
  }

  const updated = updateBooking(id, { status });
  if (!updated) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const car = findCarById(updated.carId);
  return NextResponse.json({ booking: { ...updated, car: car ?? null } });
}