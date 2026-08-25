import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "portfolioData.json");
const ADMIN_PASSCODE = "admin123"; // default passcode

export async function GET() {
  try {
    const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8");
    const data = JSON.parse(fileContent);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read portfolio data." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const headerPasscode = request.headers.get("X-Admin-Passcode");
    
    if (headerPasscode !== ADMIN_PASSCODE) {
      return NextResponse.json({ error: "Unauthorized access. Invalid passcode." }, { status: 401 });
    }

    const newPortfolioData = await request.json();
    
    // Simple basic structures check
    if (!newPortfolioData.name || !newPortfolioData.email) {
      return NextResponse.json({ error: "Invalid data format. Name and email are required." }, { status: 400 });
    }

    // Format JSON with 2 spaces indentation
    const jsonString = JSON.stringify(newPortfolioData, null, 2);
    await fs.writeFile(DATA_FILE_PATH, jsonString, "utf-8");

    return NextResponse.json({ success: true, message: "Portfolio updated successfully." });
  } catch (error) {
    console.error("Error updating portfolio:", error);
    return NextResponse.json({ error: "Failed to save portfolio updates." }, { status: 500 });
  }
}
