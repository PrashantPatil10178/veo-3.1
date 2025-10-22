/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {
  GoogleGenAI,
  Video,
  VideoGenerationReferenceImage,
  VideoGenerationReferenceType,
} from "@google/genai";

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

export async function generateVideoServer(
  params: GenerateVideoServerParams
): Promise<{ uri: string; video: Video }> {
  console.log("Starting video generation with params:", params);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({ apiKey });

  const config: any = {
    numberOfVideos: 1,
    resolution: params.resolution,
  };

  // Conditionally add aspect ratio. It's not used for extending videos.
  if (params.mode !== "Extend Video") {
    config.aspectRatio = params.aspectRatio;
  }

  const generateVideoPayload: any = {
    model: params.model,
    config: config,
  };

  // Only add the prompt if it's not empty
  if (params.prompt) {
    generateVideoPayload.prompt = params.prompt;
  }

  if (params.mode === "Frames to Video") {
    if (params.startFrame) {
      generateVideoPayload.image = {
        imageBytes: params.startFrame.base64,
        mimeType: params.startFrame.mimeType,
      };
      console.log("Generating with start frame");
    }

    const finalEndFrame = params.isLooping
      ? params.startFrame
      : params.endFrame;
    if (finalEndFrame) {
      generateVideoPayload.config.lastFrame = {
        imageBytes: finalEndFrame.base64,
        mimeType: finalEndFrame.mimeType,
      };
      if (params.isLooping) {
        console.log(
          "Generating a looping video using start frame as end frame"
        );
      } else {
        console.log("Generating with end frame");
      }
    }
  } else if (params.mode === "References to Video") {
    const referenceImagesPayload: VideoGenerationReferenceImage[] = [];

    if (params.referenceImages) {
      for (const img of params.referenceImages) {
        console.log("Adding reference image");
        referenceImagesPayload.push({
          image: {
            imageBytes: img.base64,
            mimeType: img.mimeType,
          },
          referenceType: VideoGenerationReferenceType.ASSET,
        });
      }
    }

    if (params.styleImage) {
      console.log("Adding style image as a reference");
      referenceImagesPayload.push({
        image: {
          imageBytes: params.styleImage.base64,
          mimeType: params.styleImage.mimeType,
        },
        referenceType: VideoGenerationReferenceType.STYLE,
      });
    }

    if (referenceImagesPayload.length > 0) {
      generateVideoPayload.config.referenceImages = referenceImagesPayload;
    }
  } else if (params.mode === "Extend Video") {
    if (params.inputVideoObject) {
      generateVideoPayload.video = params.inputVideoObject;
      console.log("Generating extension from input video object");
    } else {
      throw new Error("An input video object is required to extend a video.");
    }
  }

  console.log("Submitting video generation request...");
  let operation = await ai.models.generateVideos(generateVideoPayload);
  console.log("Video generation operation started:", operation);

  while (!operation.done) {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    console.log("...Generating...");
    operation = await ai.operations.getVideosOperation({
      operation: operation,
    });
  }

  if (operation?.response) {
    const videos = operation.response.generatedVideos;

    if (!videos || videos.length === 0) {
      throw new Error("No videos were generated.");
    }

    const firstVideo = videos[0];
    if (!firstVideo?.video?.uri) {
      throw new Error("Generated video is missing a URI.");
    }
    const videoObject = firstVideo.video;
    const url = videoObject.uri ? decodeURIComponent(videoObject.uri) : "";

    console.log("Video generation completed:", url);
    return { uri: url, video: videoObject };
  } else {
    console.error("Operation failed:", operation);
    throw new Error("No videos generated.");
  }
}
