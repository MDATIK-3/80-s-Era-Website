"use client";
import { useEffect, useRef, useState } from "react";

export default function VinylHero() {
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("yt-player", {
        height: "0",
        width: "0",
        videoId: "YHRvDo8rUoQ", 
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: "YHRvDo8rUoQ",
        },
        events: {
          onReady: (event) => {
            event.target.playVideo();
            setIsPlaying(true);
          },
        },
      });
    };
  }, []);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <section className="rounded-3xl retro-shadow p-8 bg-gradient-to-br from-yellow-100 via-pink-50 to-purple-100 relative">
      <div id="yt-player" style={{ display: "none" }}></div>

      <div className="grid md:grid-cols-2 items-center gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-amber-900">
            Groovy Vibes — <span className="text-rose-600">Swing</span> into 1969
          </h1>
          <p className="mt-4 text-amber-800/85">
            A playful modern take on 60's design. Built with Next.js & Tailwind.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="#events"
              className="px-5 py-3 rounded-full bg-rose-500 text-white font-semibold"
            >
              See Events
            </a>
            <a
              href="#gallery"
              className="px-5 py-3 rounded-full border-2 border-rose-300 text-rose-700"
            >
              Browse Gallery
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div
            onClick={togglePlay}
            className={`relative w-56 h-56 md:w-80 md:h-80 rounded-full bg-black flex items-center justify-center cursor-pointer ${isPlaying ? "animate-spin-slow" : ""
              }`}
          >
            <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-slate-800 to-zinc-600 flex items-center justify-center">
              <div className="w-18 h-18 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-amber-800 font-bold">
                {isPlaying ? "❚❚" : "▶"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-spin-slow {
          animation: spin 5s linear infinite;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
