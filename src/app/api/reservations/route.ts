import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import {
  reservationSchema,
  isSlotInPastKolkata,
} from "@/lib/reservations/schema";
import { getSupabaseClient } from "@/lib/supabase/client";

function generateBookingReference(): string {
  return `MYTH-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (isSlotInPastKolkata(data.date, data.time)) {
      return NextResponse.json(
        { error: "Selected date and time must be in the future (Asia/Kolkata)." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Reservation database is not connected yet. Please call +91 8948455656 to request a table.",
        },
        { status: 503 }
      );
    }

    const bookingReference = generateBookingReference();
    const startsAt = new Date(`${data.date}T${data.time}:00+05:30`);
    const endsAt = new Date(startsAt.getTime() + 2 * 60 * 60 * 1000);

    const { error } = await supabase.from("reservations").insert({
      booking_reference: bookingReference,
      full_name: data.fullName,
      mobile_number: data.mobile,
      email: data.email || null,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      guest_count: data.guests,
      occasion: data.occasion,
      special_requests: data.specialRequests || null,
      status: "PENDING",
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save reservation request. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        bookingReference,
        status: "PENDING",
        message:
          "Your reservation request has been received. The Myth team will review availability.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
