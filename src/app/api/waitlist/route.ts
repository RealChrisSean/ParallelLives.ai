import { NextRequest, NextResponse } from "next/server";
import { getConnection } from "@/lib/db";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function generateRefId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export async function POST(request: NextRequest) {
  let connection;
  try {
    const { email, source } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    connection = await getConnection();

    // Check if already exists
    const [existing] = await connection.execute(
      "SELECT ref_id FROM waitlist WHERE email = ?",
      [email]
    );

    if (Array.isArray(existing) && existing.length > 0) {
      await connection.end();
      return NextResponse.json({ success: true, refId: (existing[0] as { ref_id: string }).ref_id });
    }

    const refId = generateRefId();
    const id = crypto.randomUUID();

    // Insert into TiDB
    await connection.execute(
      "INSERT INTO waitlist (id, email, source, ref_id, created_at) VALUES (?, ?, ?, ?, NOW())",
      [id, email, source || "direct", refId]
    );

    await connection.end();

    console.log("Waitlist signup:", { email, source, refId });

    // Send confirmation email with Resend
    try {
      await resend.emails.send({
        from: "Parallel Lives <hello@parallellives.ai>",
        to: email,
        subject: "You're on the waitlist",
        html: `
          <div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
            <h1 style="font-size: 24px; margin-bottom: 16px;">You're in.</h1>
            <p style="color: #666; line-height: 1.6;">
              When Parallel Lives launches, you'll be first to know.
            </p>
            <p style="color: #666; line-height: 1.6; margin-top: 24px;">
              Until then, follow the journey:
            </p>
            <p style="margin-top: 8px;">
              <a href="https://twitter.com/ChrisSean" style="color: #8b5cf6;">Twitter</a> |
              <a href="https://tiktok.com/@chrissean" style="color: #8b5cf6;">TikTok</a> |
              <a href="https://youtube.com/@ChrisSean" style="color: #8b5cf6;">YouTube</a>
            </p>
            <p style="color: #999; margin-top: 32px; font-size: 14px;">
              See you in the future,<br/>
              Chris
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Failed to send email:", emailError);
      // Don't fail the signup if email fails
    }

    return NextResponse.json({ success: true, refId });
  } catch (error) {
    console.error("Waitlist error:", error);
    if (connection) await connection.end();
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}

// GET endpoint to check waitlist count
export async function GET() {
  let connection;
  try {
    connection = await getConnection();
    const [rows] = await connection.execute("SELECT COUNT(*) as count FROM waitlist");
    await connection.end();
    return NextResponse.json({ count: (rows as { count: number }[])[0].count });
  } catch (error) {
    console.error("Error getting count:", error);
    if (connection) await connection.end();
    return NextResponse.json({ error: "Failed to get count" }, { status: 500 });
  }
}
