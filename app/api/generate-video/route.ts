/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { generateVideoServer } from "@/lib/geminiService.server";
import { checkRateLimit } from "@/lib/rateLimit";

export const maxDuration = 300; // 5 minutes max duration for video generation

export async function POST(request: NextRequest) {
  try {
    // 1. Check authentication - Verify user is logged in
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in to generate videos." },
        { status: 401 }
      );
    }

    // 2. Apply rate limiting based on user token/session
    const rateLimitResult = checkRateLimit(session.username);

    if (!rateLimitResult.allowed) {
      const resetTime = new Date(rateLimitResult.resetAt);
      return NextResponse.json(
        {
          error:
            "Rate limit exceeded. You have reached the maximum number of video generations allowed.",
          resetAt: resetTime.toISOString(),
          message: `Please try again after ${resetTime.toLocaleTimeString()}`,
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": "10",
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
            "Retry-After": Math.ceil(
              (rateLimitResult.resetAt - Date.now()) / 1000
            ).toString(),
          },
        }
      );
    }

    // 3. Parse and validate request
    const params = await request.json();

    // 4. Generate video on server with hidden API key
    const { uri, video } = await generateVideoServer(params);

    // 5. Fetch the video blob
    const apiKey = process.env.GEMINI_API_KEY;
    const res = await fetch(`${uri}&key=${apiKey}`);

    if (!res.ok) {
      throw new Error(`Failed to fetch video: ${res.status} ${res.statusText}`);
    }

    const videoBlob = await res.blob();
    const buffer = await videoBlob.arrayBuffer();

    // 6. Return video with rate limit headers
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "video/mp4",
        "Content-Length": buffer.byteLength.toString(),
        "X-Video-Uri": uri,
        "X-Video-Object": JSON.stringify(video),
        "X-RateLimit-Limit": "10",
        "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
        "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
      },
    });
  } catch (error) {
    console.error("Video generation error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
