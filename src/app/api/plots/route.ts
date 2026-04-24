import { NextResponse } from "next/server";
import { defaultScoringSettings, seedPlots } from "@/lib/mock-data";
import { scorePlots } from "@/lib/scoring";

export async function GET() {
  return NextResponse.json(scorePlots(seedPlots, defaultScoringSettings));
}
