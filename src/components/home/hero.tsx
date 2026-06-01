export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <h1 className="text-5xl font-bold">Rent Bikes & Cars Across Nepal</h1>

        <p className="mt-6 text-lg text-gray-600">
          Find trusted vehicles from local owners at affordable prices.
        </p>

        {/* Search Bar */}
        <div className="mx-auto mt-10 flex max-w-3xl items-center gap-3 rounded-2xl border bg-white p-3 shadow-md">
          <input
            type="text"
            placeholder="Location"
            className="flex-1 outline-none"
          />

          <input type="date" className="outline-none" />

          <button className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-widest rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:from-emerald-400 hover:to-emerald-500 hover:shadow-[0_0_45px_rgba(16,185,129,0.6)] hover:scale-[1.02] active:scale-95">
            Search
          </button>
        </div>

        {/* Categories */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 px-4">
          {/* 🏍️ BIKE CARD (Active State Example) */}
          <button
            className="
      group relative w-40 h-16 flex items-center gap-3 px-4
    bg-white border border-gray-200 rounded-xl
    text-gray-700 transition-all duration-200
    hover:scale-105 hover:border-[#10B981] hover:text-[#10B981] hover:shadow-[0_8px_20px_rgba(16,185,129,0.15)]
  "
          >
            {/* Clean Active State Indicator */}
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-white" />

            <div className="text-2xl transition-transform duration-200 group-hover:scale-110">
              <img src="/images/bike.svg" alt="Bike Icon" className="w-6 h-6" />
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Select
              </span>
              <span className="text-sm font-bold tracking-wide">Bike</span>
            </div>
          </button>

          {/* 🛵 SCOOTER CARD (Passive State) */}
          <button
            className="
    group relative w-40 h-16 flex items-center gap-3 px-4
    bg-white border border-gray-200 rounded-xl
    text-gray-700 transition-all duration-200
    hover:scale-105 hover:border-[#10B981] hover:text-[#10B981] hover:shadow-[0_8px_20px_rgba(16,185,129,0.15)]
  "
          >
            <div className="text-2xl transition-transform duration-200 group-hover:scale-110">
              🛵
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 transition-colors duration-200 group-hover:text-[#10B981]/70">
                Select
              </span>
              <span className="text-sm font-semibold tracking-wide transition-colors duration-200">
                Scooter
              </span>
            </div>
          </button>

          {/* 🚗 CAR CARD (Passive State) */}
          <button
            className="
    group relative w-40 h-16 flex items-center gap-3 px-4
    bg-white border border-gray-200 rounded-xl
    text-gray-700 transition-all duration-200
    hover:scale-105 hover:border-[#10B981] hover:text-[#10B981] hover:shadow-[0_8px_20px_rgba(16,185,129,0.15)]
  "
          >
            <div className="text-2xl transition-transform duration-200 group-hover:scale-110">
              🚗
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 transition-colors duration-200 group-hover:text-[#10B981]/70">
                Select
              </span>
              <span className="text-sm font-semibold tracking-wide transition-colors duration-200">
                Car
              </span>
            </div>
          </button>

          {/* 🚙 JEEP CARD (Passive State) */}
          <button
            className="
    group relative w-40 h-16 flex items-center gap-3 px-4
    bg-white border border-gray-200 rounded-xl
    text-gray-700 transition-all duration-200
    hover:scale-105 hover:border-[#10B981] hover:text-[#10B981] hover:shadow-[0_8px_20px_rgba(16,185,129,0.15)]
  "
          >
            <div className="text-2xl transition-transform duration-200 group-hover:scale-110">
              🚙
            </div>

            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 transition-colors duration-200 group-hover:text-[#10B981]/70">
                Select
              </span>
              <span className="text-sm font-semibold tracking-wide transition-colors duration-200">
                Jeep
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
