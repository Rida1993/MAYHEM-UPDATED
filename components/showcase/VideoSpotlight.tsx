"use client"

import { useState, useRef } from "react"
import { Play, Pause, Volume2, VolumeX, Clapperboard, Film } from "lucide-react"

export default function VideoSpotlight({
  videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  title = "Cinematic 4K UHD Video Recording",
  subtitle = "With Super Steady OIS Stabilization",
}: {
  videoUrl?: string
  title?: string
  subtitle?: string
}) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="relative rounded-3xl overflow-hidden bg-black aspect-[16/9] border border-neutral-800 shadow-2xl group">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {/* Top Tag */}
        <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs font-semibold border border-white/10">
          <Film size={14} className="text-pink-400" />
          <span>Cinematic Recording in Action</span>
        </div>

        {/* Bottom Bar Info */}
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
          <div>
            <h3 className="text-xl sm:text-3xl font-bold tracking-tight">{title}</h3>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition border border-white/20"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={toggleMute}
              className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition border border-white/20"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
