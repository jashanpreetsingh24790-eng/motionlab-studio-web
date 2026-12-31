import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.prompt || typeof body.prompt !== "string") {
    return NextResponse.json({ error: "Please enter a text prompt." }, { status: 400 });
  }

  const endpoint = process.env.VIDEO_PROVIDER_URL;
  const key = process.env.VIDEO_PROVIDER_KEY;

  if (!endpoint) {
    return NextResponse.json({
      error: "The website interface is ready, but no video-generation provider is connected yet. A real text-to-video model endpoint is required; the duration choices are saved and sent with each request."
    }, { status: 503 });
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(key ? { Authorization: `Bearer ${key}` } : {})
      },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: data.error || "The video provider rejected the request." }, { status: response.status });
    }
    if (!data.videoUrl) {
      return NextResponse.json({ error: "Provider response did not include videoUrl. Configure an adapter for your provider." }, { status: 502 });
    }
    return NextResponse.json({ videoUrl: data.videoUrl });
  } catch {
    return NextResponse.json({ error: "Could not reach the configured video provider." }, { status: 502 });
  }
}