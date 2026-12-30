import { NextRequest, NextResponse } from "next/server";
import {
  TIME_SLOTS,
  isSlotInPastKolkata,
} from "@/lib/reservations/schema";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { error: "Valid date (YYYY-MM-DD) is required." },
      { status: 400 }
    );
  }

  const slots = TIME_SLOTS.map((time) => ({
    time,
    available: !isSlotInPastKolkata(date, time),
  }));

  return NextResponse.json({
    date,
    timezone: "Asia/Kolkata",
    inventoryConfigured: false,
    slots,
  });
}
