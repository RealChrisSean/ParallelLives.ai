import { NextRequest, NextResponse } from "next/server";
// import { Resend } from "resend";  // Uncomment when ready

// const resend = new Resend(process.env.RESEND_API_KEY);

// For now, we'll just store in memory (replace with TiDB later)
const waitlist: { email: string; source: string; refId: string; createdAt: Date }[] = [];

function generateRefId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export async function POST(request: NextRequest) {
  try {
    const { email, source } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // Check if already exists
    const existing = waitlist.find((w) => w.email === email);
    if (existing) {
      return NextResponse.json({ success: true, refId: existing.refId });
    }

    const refId = generateRefId();

    // TODO: Replace with TiDB insert
    // await db.execute(
    //   "INSERT INTO waitlist (id, email, source, ref_id) VALUES (?, ?, ?, ?)",
    //   [crypto.randomUUID(), email, source || "direct", refId]
    // );

    waitlist.push({
      email,
      source: source || "direct",
      refId,
      createdAt: new Date(),
    });

    console.log("Waitlist signup:", { email, source, refId });

    // TODO: Send confirmation email with Resend
    // await resend.emails.send({
    //   from: "Chris <chris@parallellives.ai>",
    //   to: email,
    //   subject: "You're on the list ✨",
    //   html: `
    //     <div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
    //       <h1 style="font-size: 24px; margin-bottom: 16px;">You're in.</h1>
    //       <p style="color: #666; line-height: 1.6;">
    //         When Parallel Lives launches, you'll be first to know.
    //       </p>
    //       <p style="color: #666; line-height: 1.6; margin-top: 24px;">
    //         Until then, follow the journey:
    //       </p>
    //       <p style="margin-top: 8px;">
    //         <a href="https://twitter.com/ChrisSean" style="color: #8b5cf6;">Twitter</a> •
    //         <a href="https://tiktok.com/@chrissean" style="color: #8b5cf6;">TikTok</a> •
    //         <a href="https://youtube.com/@ChrisSean" style="color: #8b5cf6;">YouTube</a>
    //       </p>
    //       <p style="color: #999; margin-top: 32px; font-size: 14px;">
    //         See you in the future,<br/>
    //         Chris
    //       </p>
    //     </div>
    //   `,
    // });

    return NextResponse.json({ success: true, refId });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}

// Optional: GET endpoint to check waitlist count (for you)
export async function GET() {
  return NextResponse.json({
    count: waitlist.length,
    // Don't expose emails publicly
  });
}
