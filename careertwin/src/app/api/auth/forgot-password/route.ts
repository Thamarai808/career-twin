import { NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check email configuration first to ensure consistent responses
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("Email service is not configured. Missing SMTP environment variables.");
      return NextResponse.json({ error: "Email service is not configured on the server." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    try {
      await transporter.verify();
    } catch (configError) {
      console.error("Email provider rejected connection:", configError);
      return NextResponse.json({ error: "Email service is currently unavailable." }, { status: 500 });
    }

    await connectDB();
    const user = await User.findOne({ email });

    if (!user) {
      // User doesn't exist. We could fake a delay here for perfect timing attack mitigation,
      // but returning success is the primary requirement for a generic response.
      return NextResponse.json({ success: true });
    }

    // Rate limiting: prevent spamming resets (e.g., if one was requested in the last 15 mins)
    if (user.resetPasswordExpires && user.resetPasswordExpires > Date.now() + 45 * 60 * 1000) {
      return NextResponse.json({ success: true });
    }

    // Generate secure single-use token
    const resetToken = crypto.randomBytes(32).toString("hex");
    
    // Hash token for database storage
    const resetPasswordHash = crypto.createHash("sha256").update(resetToken).digest("hex");
    
    // Set expiry to 1 hour from now
    const resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);

    user.resetPasswordHash = resetPasswordHash;
    user.resetPasswordExpires = resetPasswordExpires;
    await user.save();

    // Send email
    const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_FROM || "noreply@careertwin.com",
      to: user.email,
      subject: "CareerTwin - Password Reset Request",
      text: `You requested a password reset for your CareerTwin account.\n\nPlease click on the following link, or paste it into your browser to complete the process:\n\n${resetUrl}\n\nIf you did not request this, please ignore this email and your password will remain unchanged.\nThis link will expire in 1 hour.`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>Password Reset Request</h2>
          <p>You requested a password reset for your CareerTwin account.</p>
          <p>Please click on the button below to complete the process:</p>
          <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; margin: 20px 0; background-color: #4f46e5; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
          <p>Or copy and paste this link into your browser:</p>
          <p><a href="${resetUrl}">Click here to reset your password</a></p>
          <p>If you did not request this, please ignore this email and your password will remain unchanged.</p>
          <p>This link will expire in 1 hour.</p>
        </div>
      `,
    };

    try {
      await transporter.verify(); // Check if provider accepts connections
      await transporter.sendMail(mailOptions);
    } catch (mailError) {
      console.error("Email provider rejected the send request or connection failed.", mailError);
      return NextResponse.json({ error: "Email provider failed to send the reset link." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "An error occurred" }, { status: 500 });
  }
}
