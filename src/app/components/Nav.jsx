"use client";
import Link from 'next/link'

export default function Nav(){
  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-amber-100">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-rose-300 flex items-center justify-center font-bold">M</div>
          <div className="text-sm font-bold text-amber-900">Modish 1969</div>
        </Link>

        <nav className="hidden md:flex gap-6 text-amber-900">
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#events">Events</a>
          <a href="#contact" className="px-3 py-1 rounded-full bg-amber-200">Join</a>
        </nav>

      </div>
    </header>
  )
}