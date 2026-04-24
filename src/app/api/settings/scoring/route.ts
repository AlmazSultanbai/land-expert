import { NextResponse } from "next/server";
import { defaultScoringSettings } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(defaultScoringSettings);
}
