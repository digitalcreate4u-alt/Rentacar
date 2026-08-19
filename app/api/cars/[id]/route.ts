import { NextRequest, NextResponse } from "next/server";
import { findCarById } from "@/lib/db";

export async function GET(_req: NextRequest, ctx: RouteContext<"/api/cars/[id]">) {
  const { id } = await ctx.params;
  const car = findCarById(id);
  if (!car) {
    return NextResponse.json({ error: "Car not found." }, { status: 404 });
  }
  return NextResponse.json({ car });
}