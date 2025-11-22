import { useMemo } from 'react';

const RightBar = () => {
  const quickTopics = useMemo(() => [
    "AI & Future",
    "Design inspo",
    "Productivity",
    "Indie devs",
    "Tech news",
  ], []);

  const liveSpaces = useMemo(() => [
    { title: "Designing humane AI", host: "@nexuslabs", listeners: "2.1k" },
    { title: "Building habit loops", host: "@systems", listeners: "987" },
  ], []);

  const trends = useMemo(() => [
    { title: "#NexusLaunch", meta: "Trending in Turkey", stat: "50.4K posts" },
    { title: "#buildinpublic", meta: "Tech · Trending", stat: "12.7K posts" },
    { title: "Midnight shipping", meta: "Product design", stat: "8,460 posts" },
    { title: "Indie SaaS", meta: "Startups · Popular", stat: "18.1K posts" },
  ], []);

  return (
    <div className="fixed right-0 top-0 hidden h-screen w-80 flex-col border-l border-white/5 bg-black/30 backdrop-blur-2xl lg:flex overflow-y-auto">
      <div className="flex flex-col min-h-full px-6 py-8">
        <div className="space-y-6 flex-1">
        {/* Search Bar */}
        <div className="sticky top-6 z-10 space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search Nexus"
              className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-teal-400/60 focus:bg-black/40 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {quickTopics.map((topic) => (
              <button
                key={topic}
                className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-gray-300 transition-all hover:border-teal-400/60 hover:text-white"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {/* Trends Card */}
          <div className="rounded-3xl border border-white/5 bg-white/5 shadow-xl shadow-black/30">
            <div className="border-b border-white/5 px-5 py-4">
              <h2 className="text-lg font-bold text-white">Trends for you</h2>
            </div>
            <div className="divide-y divide-white/5">
              {trends.map((trend) => (
                <button
                  key={trend.title}
                  className="block w-full px-5 py-4 text-left transition-colors hover:bg-white/5"
                >
                  <p className="text-xs uppercase tracking-wide text-gray-500">{trend.meta}</p>
                  <p className="mt-1 font-semibold text-white">{trend.title}</p>
                  <p className="text-xs text-gray-500">{trend.stat}</p>
                </button>
              ))}
            </div>
            <div className="px-5 py-4">
              <button className="text-sm font-semibold text-teal-400 transition hover:text-teal-300">
                Show more
              </button>
            </div>
          </div>
      
          {/* Who to Follow Card */}
          <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 via-white/0 to-transparent backdrop-blur-xl">
            <div className="border-b border-white/5 px-5 py-4">
              <h2 className="text-lg font-bold text-white">Creators to follow</h2>
            </div>
            <div className="divide-y divide-white/5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/30" />
                    <div>
                      <p className="text-sm font-semibold text-white">Creative User</p>
                      <p className="text-xs text-gray-500">@creative{i}</p>
                    </div>
                  </div>
                  <button className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-gray-200">
                    Follow
                  </button>
                </div>
              ))}
            </div>
            <div className="px-5 py-4">
              <button className="text-sm font-semibold text-teal-400 transition hover:text-teal-300">
                Discover more
              </button>
            </div>
          </div>

          {/* Live spaces */}
          <div className="rounded-3xl border border-white/5 bg-black/40 p-5 shadow-inner shadow-black/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Live Spaces</p>
                <p className="text-xs text-gray-500">Happening now</p>
              </div>
              <div className="rounded-full border border-teal-500/40 bg-teal-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-teal-300">
                live
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {liveSpaces.map((space) => (
                <div key={space.title} className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
                  <p className="text-sm font-semibold text-white">{space.title}</p>
                  <p className="text-xs text-gray-500">{space.host}</p>
                  <p className="mt-2 text-xs text-teal-300">{space.listeners} listeners</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/5 text-xs leading-5 text-gray-600">
          <span className="mr-2 cursor-pointer hover:underline">Terms</span>
          <span className="mr-2 cursor-pointer hover:underline">Privacy</span>
          <span className="mr-2 cursor-pointer hover:underline">Cookies</span>
          <span>© 2024 Nexus</span>
        </div>
      </div>
    </div>
  );
};

export default RightBar;
