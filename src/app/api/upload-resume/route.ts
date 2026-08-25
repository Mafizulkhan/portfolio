import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const ADMIN_PASSCODE = "admin123";

export async function POST(request: Request) {
  try {
    const headerPasscode = request.headers.get("X-Admin-Passcode");
    if (headerPasscode !== ADMIN_PASSCODE) {
      return NextResponse.json({ error: "Unauthorized access. Invalid passcode." }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("resume") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    // Convert file to Buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Ensure upload directory exists
    const uploadDir = path.join(process.cwd(), "public", "assets");
    await fs.mkdir(uploadDir, { recursive: true });

    // Write file to public/assets/resume.pdf
    const filePath = path.join(uploadDir, "resume.pdf");
    await fs.writeFile(filePath, buffer);

    // Return the new URL with a timestamp query param to bypass browser caching
    const timestamp = Date.now();
    const resumeUrl = `/assets/resume.pdf?t=${timestamp}`;

    return NextResponse.json({ success: true, resumeUrl });
  } catch (error: any) {
    console.error("Error uploading resume:", error);
    return NextResponse.json({ error: error.message || "Failed to upload resume file." }, { status: 500 });
  }
}
