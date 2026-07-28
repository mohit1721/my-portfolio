import { NextResponse } from "next/server";
import { z } from "zod";
import { headers } from "next/headers";
import { recordEvent } from "../../../lib/analytics";
import { sendContactMail } from "../../../lib/mail";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10).max(4000),
});

export async function POST(request) {
  try {
    const body = await request.json();

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please complete every field with valid details.",
        },
        {
          status: 400,
        }
      );
    }

    const { name, email, message } = parsed.data;

    await sendContactMail({
      name,
      email,
      message,
    });

    const headerList = await headers();

    await recordEvent({
      type: "contact_submission",
      page: "/contact",
      referrer: headerList.get("referer") || "direct",
      userAgent: headerList.get("user-agent") || "",
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks — your message has been sent.",
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        error: "Unable to send message.",
      },
      {
        status: 500,
      }
    );
  }
}