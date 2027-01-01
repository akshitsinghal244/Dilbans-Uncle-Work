"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { Header } from "@/components/header";

interface Video {
  title: string;
  url: string;
  id?: string;
  number?: number;
}

const UNWANTED_VIDEO_IDS = [
  "td_7WI6Jaos",
  "sjIqP9pJc9E",
  "bp-Oq_RoF-0",
  "hrdosb01SNg",
  "KxZnc0BCulA",
  "_bhP6UWtsss",
  "37ThVBpAK8M",
  "tppuDfO-55Q",
];

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [loadCount, setLoadCount] = useState(9);

  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isMobile) {
      setShowInstallBanner(true);
    }
  }, []);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await fetch("/api/youtube-videos");
        const data = await res.json();

        if (data.videos) {
          const filteredVideos = data.videos.filter(
            (v: any) => !UNWANTED_VIDEO_IDS.includes(v.id)
          );

          const numberedVideos = filteredVideos.map((v: Video, i: number) => ({
            ...v,
            number: filteredVideos.length - i,
          }));

          setVideos(numberedVideos);
        }
      } catch (err) {
        console.error("Failed to fetch videos:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchVideos();
  }, []);

  const filteredVideos = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return videos;

    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(query) ||
        v.number?.toString() === query
    );
  }, [search, videos]);

  const displayedVideos = useMemo(() => {
    return filteredVideos.slice(0, loadCount);
  }, [filteredVideos, loadCount]);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 500
    ) {
      setLoadCount((prev) =>
        prev < filteredVideos.length ? prev + 9 : prev
      );
    }
  }, [filteredVideos.length]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {showInstallBanner && (
        <div className="bg-blue-50 border-b border-blue-200 py-3 px-4 text-center text-sm">
          <button
            onClick={() => setShowInstructions(true)}
            className="font-medium text-blue-700 hover:underline"
          >
            📱 Add this page to your home screen for easier access
          </button>
        </div>
      )}

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-3xl lg:text-4xl font-bold text-center mb-6">
          Videos by Dr. Dilbans Singh Pandher
        </h1>

        <div className="mb-8 text-center">
          <input
            type="text"
            placeholder="Search for videos by number or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearchKey}
            className="border border-gray-400 rounded-md px-3 py-2 w-full max-w-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-black"
          />
        </div>

        {loading ? (
          <p className="text-center text-lg text-muted-foreground">
            Loading videos...
          </p>
        ) : displayedVideos.length === 0 ? (
          <p className="text-center text-lg text-muted-foreground">
            No videos found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedVideos.map((video, index) => (
              <div
                key={`${video.id}-${index}`}
                className="rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-[1.01] bg-white"
              >
                <h2 className="text-center font-semibold p-2 bg-gray-100 text-gray-800">
                  #{video.number} — {video.title}
                </h2>

                <div className="aspect-video">
                  <iframe
                    src={video.url}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showInstructions && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 text-sm space-y-4">
            <h3 className="text-lg font-semibold text-center">
              Add to Home Screen
            </h3>

            <div className="space-y-3 text-gray-700">
              <p>
                <strong>iPhone / iPad:</strong>
              </p>
              <p>
                Tap the <strong>Share</strong> icon in Safari and select
                <strong> “Add to Home Screen”.</strong>
              </p>

              <p>
                <strong>Android:</strong>
              </p>
              <p>
                Tap the <strong>⋮ menu</strong> in Chrome and choose
                <strong> “Add to Home Screen”.</strong>
              </p>
            </div>

            <button
              onClick={() => setShowInstructions(false)}
              className="w-full mt-2 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
