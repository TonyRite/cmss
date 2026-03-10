import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const paymentSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  amount: z.string().min(1, "Amount is required"),
  currency: z.enum(["TZS", "USD"]),
  purpose: z.string().min(1, "Payment purpose is required"),
  reference: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = paymentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    // TODO: Integrate with NBC bank payment API
    // For now, log the payment request and send instructions
    console.log("Payment request:", result.data);

    // TODO: Send payment instructions email via Resend
    // Include bank details and reference number

    return NextResponse.json({
      success: true,
      message:
        "Payment request received. Bank transfer instructions have been sent to your email. Please use the reference number provided when making the transfer.",
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
