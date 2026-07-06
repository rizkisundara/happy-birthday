import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const { wish } = await request.json();

    if (!wish || typeof wish !== "string" || !wish.trim()) {
      return NextResponse.json(
        { error: "Wish content is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY environment variable");
      return NextResponse.json(
        { error: "Email configuration error on server" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: "Birthday Wish <onboarding@resend.dev>",
      to: "rizkisundara5@gmail.com",
      subject: "🎂 New Birthday Wish from Gug",
      text: `New Birthday Wish\n\n--------------------------------\n\nWish:\n\n${wish.trim()}\n\n--------------------------------\n\nSent from Birthday Website`,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Internal server error";
    console.error("Failed to send wish email:", err);
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
