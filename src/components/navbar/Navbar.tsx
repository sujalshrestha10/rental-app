export default function Navbar() {
  return (
    <>
      <nav className="border-b bg-white h-30%">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <div>
            <h1 className="text-2xl font-bold text-[#10B981]">Sawari Sathi</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/home">Home</a>
            <a href="/vehicles">Vehicles</a>
            <a href="/host">Become a Host</a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 bg-emerald-600 text-white font-medium text-sm rounded-lg shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all duration-200">
              Login
            </button>

            <button
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-xl hover:bg-white/80 hover:border-emerald-400/50 hover:text-emerald-700 hover:shadow-[0_12px_24px_rgba(16,185,129,0.15)]
    "
            >
              {/* Subtle inner greenish flash layer */}
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

              <span className="relative z-10">Sign Up</span>

              {/* Small clean arrow that moves right on hover */}
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transform transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>
      ;
    </>
  );
}
