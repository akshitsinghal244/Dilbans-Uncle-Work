import { NextResponse } from "next/server";

export async function GET() {
  try {
    const API_KEY = process.env.YOUTUBE_API_KEY;
    const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID;

    if (!API_KEY) {
      return NextResponse.json(
        { error: "Missing YouTube API key in environment variables." },
        { status: 500 }
      );
    }
    if (!CHANNEL_ID) {
      return NextResponse.json(
        { error: "Missing YouTube Channel ID in environment variables." },
        { status: 500 }
      );
    }

    let videos: { id: string; title: string; url: string }[] = [];
    let nextPageToken = "";

    do {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=50&pageToken=${nextPageToken}`
      );

      if (!res.ok) {
        const text = await res.text();
        return NextResponse.json(
          { error: `YouTube API error: ${res.status} - ${text}` },
          { status: 500 }
        );
      }

      const data = await res.json();

      if (!data.items) {
        return NextResponse.json(
          { error: "No items returned from YouTube API." },
          { status: 500 }
        );
      }

      const items = data.items
        .filter((item: any) => item.id.kind === "youtube#video")
        .map((item: any) => ({
          id: item.id.videoId, // ✅ Added ID for filtering
          title: item.snippet.title,
          url: `https://www.youtube.com/embed/${item.id.videoId}`,
        }));

      videos = [...videos, ...items];
      nextPageToken = data.nextPageToken || "";
    } while (nextPageToken);

    return NextResponse.json({ videos });
  } catch (err) {
    console.error("Error fetching YouTube videos:", err);
    return NextResponse.json(
      { error: "Failed to fetch videos. Check server logs for details." },
      { status: 500 }
    );
  }
}
