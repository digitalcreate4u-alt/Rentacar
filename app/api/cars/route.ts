import { NextResponse } from "next/server";
import { getCars } from "@/lib/db";

export async function GET() {
  const cars = getCars();
  return NextResponse.json({ cars });
}