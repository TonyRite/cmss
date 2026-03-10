import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const volunteerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  nationality: z.string().min(1, "Nationality is required"),
  city: z.string().min(1, "City is required"),
  education: z.string().min(1, "Education level is required"),
  occupation: z.string().optional(),
  program: z.string().min(1, "Please select a program"),
  skills: z.array(z.string()),
  experience: z.string().optional(),
  motivation: z.string().min(10, "Please share your motivation"),
  availability: z.string().min(1, "Availability is required"),
  emergencyName: z.string().min(2, "Emergency contact name is required"),
  emergencyPhone: z.string().min(10, "Emergency contact phone is required"),
  agreeTerms: z.literal(true, { error: "You must agree to the terms" }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = volunteerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    // TODO: Save to database and send confirmation email
    console.log("Volunteer application:", result.data);

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
