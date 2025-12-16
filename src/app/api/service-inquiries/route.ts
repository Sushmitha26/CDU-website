import { NextResponse } from "next/server";
import { z } from "zod";

// Schema matching the form
const inquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  preferredContact: z.enum(["email", "phone"]),
  interests: z.array(z.string()).min(1),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the privacy policy.",
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate data
    const validatedData = inquirySchema.parse(body);

    // Mock "Notify Admin" logic
    console.log("--- NEW SERVICE INQUIRY ---");
    console.log(JSON.stringify(validatedData, null, 2));
    console.log("---------------------------");

    // In a real app, you would send an email here using Resend, SendGrid, etc.
    // or save to a database.

    return NextResponse.json({ success: true, message: "Inquiry received" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}






