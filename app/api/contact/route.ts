
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clean(value: unknown, max = 4000) {
  return String(value ?? "").trim().slice(0, max);
}

function cleanArray(value: unknown, maxItems = 10) {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => clean(item, 200))
    .filter(Boolean)
    .slice(0, maxItems);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot protection
    if (clean(body.websiteConfirm, 200)) {
      return NextResponse.json({ ok: true });
    }

    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    const selectedPlan = clean(body.selectedPlan, 160);
    const enquiryNeed = clean(body.enquiryNeed, 200);
    const message = clean(body.message, 1000);

    const services = cleanArray(body.services, 10);
    const goals = cleanArray(body.goals, 20);

    // Required field validation
    if (!name || !phone || services.length === 0 || goals.length === 0) {
      return NextResponse.json(
        {
          message:
            "Please enter your name and contact number, and select at least one service and goal.",
        },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return NextResponse.json(
        { message: "Please enter a valid contact number." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("Missing RESEND_API_KEY");

      return NextResponse.json(
        { message: "Email service is not configured yet." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() ||
      "hello@sharprays.com";

    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Sharp Rays Website <onboarding@resend.dev>";

    const serviceTitle = services.join(", ");

    const safe = {
      name: escapeHtml(name),
      phone: escapeHtml(phone),
      services: services.map(escapeHtml),
      goals: goals.map(escapeHtml),
      selectedPlan: escapeHtml(selectedPlan || "Not selected"),
      enquiryNeed: escapeHtml(enquiryNeed || "Not selected"),
      message: escapeHtml(message).replace(/\n/g, "<br />"),
    };

    const serviceList = safe.services
      .map((item) => `<li style="margin-bottom:6px;">${item}</li>`)
      .join("");

    const goalList = safe.goals
      .map((item) => `<li style="margin-bottom:6px;">${item}</li>`)
      .join("");

    // Show message box only if customer entered something
    const messageHtml = message
      ? `
        <div style="
          margin-top:24px;
          padding:20px;
          border:1px solid #D8E3E9;
          border-radius:12px;
          background:#F8FAFC;
        ">
          <strong style="display:block;margin-bottom:10px;">
            Project / Enquiry Details
          </strong>

          <div style="font-size:14px;line-height:1.8;color:#405A79;">
            ${safe.message}
          </div>
        </div>
      `
      : "";

    const messageText = message
      ? `\nProject / Enquiry Details:\n${message}\n`
      : "";

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Sharp Rays Enquiry — ${serviceTitle}`,

      html: `
        <div style="
          font-family:Arial,sans-serif;
          max-width:720px;
          margin:0 auto;
          color:#0B2A52;
        ">

          <div style="padding:24px 0;border-bottom:1px solid #DCE5EB;">
            <h1 style="font-size:24px;margin:0;">
              New Website Enquiry
            </h1>

            <p style="margin:8px 0 0;color:#60758A;">
              ${escapeHtml(serviceTitle)}
            </p>
          </div>

          <table style="
            width:100%;
            border-collapse:collapse;
            font-size:14px;
            line-height:1.7;
            margin-top:20px;
          ">

            <tr>
              <td style="padding:10px 0;font-weight:700;width:180px;">Name</td>
              <td>${safe.name}</td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-weight:700;">Contact Number</td>
              <td>
                <a href="tel:${phoneDigits}" style="color:#0B2A52;">
                  ${safe.phone}
                </a>
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-weight:700;vertical-align:top;">Services</td>
              <td>
                <ul style="margin:0;padding-left:18px;">
                  ${serviceList}
                </ul>
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-weight:700;vertical-align:top;">Selected Goals</td>
              <td>
                <ul style="margin:0;padding-left:18px;">
                  ${goalList}
                </ul>
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-weight:700;">Plan</td>
              <td>${safe.selectedPlan}</td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-weight:700;">Specific Enquiry</td>
              <td>${safe.enquiryNeed}</td>
            </tr>

          </table>

          ${messageHtml}

          <p style="margin-top:28px;font-size:12px;color:#60758A;">
            Contact the customer directly at ${safe.phone}.
          </p>

          <p style="font-size:12px;color:#60758A;">
            Sharp Rays Website Enquiry
          </p>

        </div>
      `,

      text: [
        "New Sharp Rays Website Enquiry",
        "",
        `Name: ${name}`,
        `Contact Number: ${phone}`,
        "",
        "Selected Services:",
        ...services.map((item) => `- ${item}`),
        "",
        "Selected Goals:",
        ...goals.map((item) => `- ${item}`),
        "",
        `Plan: ${selectedPlan || "Not selected"}`,
        `Specific Enquiry: ${enquiryNeed || "Not selected"}`,
        messageText,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { message: "We couldn't send your enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your enquiry has been submitted successfully.",
    });

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        message: "Something went wrong while sending your enquiry.",
      },
      { status: 500 }
    );
  }
}
