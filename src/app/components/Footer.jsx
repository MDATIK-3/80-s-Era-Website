export default function Footer(){
  return (
    <footer className="bg-white/60 border-t border-amber-100 mt-12">
      <div className="max-w-6xl mx-auto p-6 text-sm text-amber-700/80 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Modish 1969</div>
        <div className="flex gap-3">
          <a className="px-3 py-1 rounded-full border">Privacy</a>
          <a className="px-3 py-1 rounded-full border">Terms</a>
        </div>
      </div>
    </footer>
  )
}