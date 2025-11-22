import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const { prompt, modelId } = await request.json();

    // Simulate generation delay based on model
    const delay = modelId === 'zeroscope-v2' ? 4000 : 2000;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Return different mock videos based on model (in a real app, this would call the specific model API)
    let videoUrl = "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

    if (modelId === 'animate-diff') {
        videoUrl = "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4";
    } else if (modelId === 'zeroscope-v2') {
        videoUrl = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
    }

    return NextResponse.json({
        id: Math.random().toString(36).substring(7),
        url: videoUrl,
        prompt: prompt,
        modelId: modelId,
        createdAt: new Date().toISOString(),
    });
}
