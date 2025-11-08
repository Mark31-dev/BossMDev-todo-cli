import { NextResponse } from "next/server";

type GenerateResponse = {
  url: string;
};

type GenerateRequest = {
  prompt?: string;
};

const SAMPLE_VIDEOS: Record<string, string> = {
  futuristic:
    "https://videos.pexels.com/video-files/2611250/2611250-uhd_2560_1440_25fps.mp4",
  nature:
    "https://videos.pexels.com/video-files/2098984/2098984-uhd_2560_1440_25fps.mp4",
  action:
    "https://videos.pexels.com/video-files/4632774/4632774-uhd_2560_1440_25fps.mp4",
};

const FALLBACK_VIDEO =
  "https://videos.pexels.com/video-files/3171812/3171812-hd_1280_720_25fps.mp4";

function chooseVideo(prompt: string) {
  const lowered = prompt.toLowerCase();

  if (lowered.includes("city") || lowered.includes("future") || lowered.includes("neon")) {
    return SAMPLE_VIDEOS.futuristic;
  }

  if (
    lowered.includes("nature") ||
    lowered.includes("butterfly") ||
    lowered.includes("forest") ||
    lowered.includes("wildlife")
  ) {
    return SAMPLE_VIDEOS.nature;
  }

  if (
    lowered.includes("chase") ||
    lowered.includes("bike") ||
    lowered.includes("action") ||
    lowered.includes("canyon")
  ) {
    return SAMPLE_VIDEOS.action;
  }

  return FALLBACK_VIDEO;
}

export async function POST(request: Request) {
  const body = (await request.json()) as GenerateRequest;
  const prompt = body.prompt?.trim();

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  const url = chooseVideo(prompt);
  const response: GenerateResponse = { url };

  return NextResponse.json(response, { status: 200 });
}
