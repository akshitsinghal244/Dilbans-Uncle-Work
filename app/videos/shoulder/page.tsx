"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"

interface Video {
  id: string
  title: string
  url: string
}

const SHOULDER_VIDEO_IDS = [
  "tppuDfO-55Q",
  "BWFLdvPVCGw",
  "9iloWcnkwRY",
  "hrdosb01SNg",
  "LM1I0LmsDPQ",
  "BBhBkCa5V-8",
  "ZomD8lLfDIw",
  "CcfpPSO1YuE",
  "PYRDneZlHT8",
  "sz1NK-Afyg8",
  "jrFJIOCK69w",
  "2PSVHY71vSM",
  "6C56O1o8Ym4",
  "tWqm0MfN28s",
  "he7zf819yzQ",
  "_ybQvYPmxd4",
  "VThSvSQjEgk",
  "yvM4njmbb-k",
  "3Z4Vyw8zSpA",
  "S4PDcVHkX6g",
  "5kpIDPPQzkA",
  "ZpTRayi-1nE",
]

export default function ShoulderVideosPage() {
  const [videos, setVideos] = useState<Video[]>([])

  useEffect(() => {
    async function loadVideos() {
      const data = await Promise.all(
        SHOULDER_VIDEO_IDS.map(async (id, index) => {
          const res = await fetch(
            `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`
          )

          const videoData = await res.json()

          return {
            id,
            title: videoData.title,
            url: `https://www.youtube.com/embed/${id}`,
          }
        })
      )

      setVideos(data)
    }

    loadVideos()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-3xl lg:text-4xl font-bold text-center mb-10">
          Shoulder Videos
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="rounded-lg overflow-hidden shadow-lg bg-white"
            >
              <h2 className="text-center font-semibold p-2 bg-gray-100 text-gray-800">
              {video.title}
              </h2>

              <div className="aspect-video">
                <iframe
                  src={video.url}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}