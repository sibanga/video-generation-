export function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 border-b border-purple-700/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎬</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">TransitionPro</h1>
              <p className="text-xs text-purple-300">Create Stunning Video Transitions</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <a href="#tutorial" className="text-purple-200 hover:text-white transition-colors text-sm font-medium">
              Tutorial
            </a>
            <a href="#examples" className="text-purple-200 hover:text-white transition-colors text-sm font-medium">
              Examples
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
