/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Video } from "@google/genai";
import { GenerateVideoParams } from "../types";

interface GenerateVideoServerParams {
  prompt: string;
  model: string;
  aspectRatio: string;
  resolution: string;
  mode: string;
  startFrame?: { base64: string; mimeType: string } | null;
  endFrame?: { base64: string; mimeType: string } | null;
  referenceImages?: Array<{ base64: string; mimeType: string }>;
  styleImage?: { base64: string; mimeType: string } | null;
  inputVideoObject?: Video | null;
  isLooping?: boolean;
}

export const generateVideo = async (
  params: GenerateVideoParams
): Promise<{ objectUrl: string; blob: Blob; uri: string; video: Video }> => {
  console.log("Starting video generation with params:", params);

  // Prepare params for server
  const serverParams: GenerateVideoServerParams = {
    prompt: params.prompt,
    model: params.model,
    aspectRatio: params.aspectRatio,
    resolution: params.resolution,
    mode: params.mode,
    isLooping: params.isLooping,
  };

  if (params.startFrame) {
    serverParams.startFrame = {
      base64: params.startFrame.base64,
      mimeType: params.startFrame.file.type,
    };
  }

  if (params.endFrame) {
    serverParams.endFrame = {
      base64: params.endFrame.base64,
      mimeType: params.endFrame.file.type,
    };
  }

  if (params.referenceImages && params.referenceImages.length > 0) {
    serverParams.referenceImages = params.referenceImages.map((img) => ({
      base64: img.base64,
      mimeType: img.file.type,
    }));
  }

  if (params.styleImage) {
    serverParams.styleImage = {
      base64: params.styleImage.base64,
      mimeType: params.styleImage.file.type,
    };
  }

  if (params.inputVideoObject) {
    serverParams.inputVideoObject = params.inputVideoObject;
  }

  // Call the server API route
  const response = await fetch("/api/generate-video", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(serverParams),
  });

  if (!response.ok) {
    const errorData = await response
      .json()
      .catch(() => ({ error: "Unknown error" }));

    // Handle rate limit errors specifically
    if (response.status === 429) {
      const resetAt = errorData.resetAt ? new Date(errorData.resetAt) : null;
      const resetTime = resetAt ? resetAt.toLocaleTimeString() : "later";
      throw new Error(
        `Rate limit exceeded. You have reached the maximum number of video generations allowed. Please try again after ${resetTime}.`
      );
    }

    // Handle authentication errors
    if (response.status === 401) {
      throw new Error("Authentication required. Please log in again.");
    }

    throw new Error(errorData.error || `Server error: ${response.status}`);
  }

  // Log rate limit info from headers
  const rateLimitRemaining = response.headers.get("X-RateLimit-Remaining");
  if (rateLimitRemaining) {
    console.log(`Rate limit remaining: ${rateLimitRemaining} requests`);
  }

  // Get video object from headers
  const videoUri = response.headers.get("X-Video-Uri") || "";
  const videoObjectStr = response.headers.get("X-Video-Object");
  const video: Video = videoObjectStr ? JSON.parse(videoObjectStr) : {};

  // Get the video blob
  const videoBlob = await response.blob();
  const objectUrl = URL.createObjectURL(videoBlob);

  return { objectUrl, blob: videoBlob, uri: videoUri, video };
};
