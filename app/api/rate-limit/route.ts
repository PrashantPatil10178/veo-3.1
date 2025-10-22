/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getRateLimitStatus } from "@/lib/rateLimit";

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get current rate limit status without incrementing
    const rateLimitStatus = getRateLimitStatus(session.username);

    return NextResponse.json({
      limit: 10,
      remaining: rateLimitStatus.remaining,
      resetAt: new Date(rateLimitStatus.resetAt).toISOString(),
      user: session.username,
    });
  } catch (error) {
    console.error("Rate limit check error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
