import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const donationSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  amount: z.string().min(1, "Donation amount is required"),
  currency: z.enum(["TZS", "USD"]),
  frequency: z.enum(["one-time", "monthly", "quarterly"]),
  anonymous: z.boolean(),
  message: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = donationSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    const { amount, currency, frequency } = result.data;

    // TODO: Integrate with NBC bank payment API for direct processing
    // TODO: Send donation receipt and payment instructions via email
    console.log("Donation received:", result.data);

    const formattedAmount = Number(amount).toLocaleString();

    return NextResponse.json({
      success: true,
      message: `Thank you for your generous ${frequency === "one-time" ? "" : frequency + " "}donation of ${formattedAmount} ${currency}! You will receive payment instructions and a receipt at your email address.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
