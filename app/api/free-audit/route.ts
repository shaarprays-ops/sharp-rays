
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

function normalizeWebsite(value: string) {
  const trimmed = value.trim();

  if (!trimmed) return "";

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);

    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return "";
    }

    return parsed.toString();
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      console.error("Missing Resend environment variables.");

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    const data = await request.json();

    // Form fields
    const name = String(data.name || "").trim();
    const websiteInput = String(data.website || "").trim();
    const service = String(data.service || "").trim();
    const goal = String(data.goal || "").trim();
    const challenge = String(data.challenge || "").trim();

    // Required field validation
    if (!name || !service) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please provide your name and select an audit area.",
        },
        { status: 400 }
      );
    }

    // Website is optional
    const website = normalizeWebsite(websiteInput);

    if (websiteInput && !website) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid website domain, or leave it blank.",
        },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "long",
      timeStyle: "short",
    });

    const safe = {
      name: escapeHtml(name),
      website: escapeHtml(website || "Not provided"),
      service: escapeHtml(service),
      goal: escapeHtml(goal || "Not provided"),
      challenge: escapeHtml(challenge || "Not provided"),
      submittedAt: escapeHtml(submittedAt),
    };

    const resend = new Resend(apiKey);

    // Send notification to Sharp Rays
    const adminEmail = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Free Audit Request — ${name}`,

      html: `
        <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#122847;">

          <div style="background:#122847;padding:28px 32px;color:#ffffff;">
            <h1 style="margin:0;font-size:24px;">
              New Free Audit Request
            </h1>

            <p style="margin:8px 0 0;color:#dce8f5;">
              Sharp Rays Website
            </p>
          </div>

          <div style="padding:28px 32px;border:1px solid #e5eaf0;">

            <p>
              A new digital audit request has been submitted.
            </p>

            <table style="width:100%;border-collapse:collapse;">

              <tr>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  <b>Name</b>
                </td>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  ${safe.name}
                </td>
              </tr>

              <tr>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  <b>Website / Domain</b>
                </td>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  ${safe.website}
                </td>
              </tr>

              <tr>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  <b>Selected Audit Area</b>
                </td>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  ${safe.service}
                </td>
              </tr>

              <tr>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  <b>Main Goal</b>
                </td>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  ${safe.goal}
                </td>
              </tr>

              <tr>
                <td style="padding:12px;border-bottom:1px solid #eee;">
                  <b>Biggest Challenges</b>
                </td>
                <td style="padding:12px;border-bottom:1px solid #eee;white-space:pre-wrap;">
                  ${safe.challenge}
                </td>
              </tr>

            </table>

            <p style="margin-top:24px;color:#718096;font-size:12px;">
              Submitted: ${safe.submittedAt}
            </p>

          </div>
        </div>
      `,
    });

    if (adminEmail.error) {
      console.error("Admin email error:", adminEmail.error);

      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to send your request. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Audit request received successfully.",
    });

  } catch (error) {
    console.error("FREE AUDIT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit audit request.",
      },
      { status: 500 }
    );
  }
}
