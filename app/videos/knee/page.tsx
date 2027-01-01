"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"

interface Video {
  id: string
  title: string
  url: string
}

const KNEE_VIDEO_IDS = [
  "Fh8RmdCnYBU",
  "PqKFj0SmGNY",
  "1dxk6bX_iRY",
  "UbkwTAGMRUk",
  "UrXGcxp58QU",
  "D0nkpFm83dE",
  "sjIqP9pJc9E",
  "tppuDfO-55Q",
  "bp-Oq_RoF-0",
  "6tfrQnDK8k0",
  "XX42dOiZHdc",
  "UZe9n1qqAsk",
  "c989qLkydwA",
  "IeSx5LXfuio",
  "GFCJAPwKUlw",
  "RdUt9dduPRQ",
  "KxZnc0BCulA",
  "_bhP6UWtsss",
  "j2fU58RSwxc",
  "JKda3ayRpW4",
  "hbLLXL6FdfU",
  "4oRbpvOkbI0",
  "dS0UwyhLwB0",
  "uAkihl22pTg",
  "9x1denABf1k",
  "lvahodwCTbw",
  "2q7S2pBeZ6k",
  "JlAohdoQJoI",
  "XWLbPekzIIw",
  "3X8XD7Bb47o",
  "_ekcfmShXAs",
  "3j_iRN27MPs",
  "rYZK6DsT3vs",
]

export default function KneeVideosPage() {
  const [videos, setVideos] = useState<Video[]>([])

  useEffect(() => {
    async function loadVideos() {
      const data = await Promise.all(
        KNEE_VIDEO_IDS.map(async (id, index) => {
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
          Knee Videos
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