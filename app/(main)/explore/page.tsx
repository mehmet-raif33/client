'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Hash, Users, Sparkles } from 'lucide-react';
import TweetCard from '@/components/TweetCard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTweets } from '@/store/slices/postsSlice';

export default function ExplorePage() {
  const dispatch = useAppDispatch();
  const { tweets, loading } = useAppSelector((state) => state.posts);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'for-you' | 'trending' | 'topics'>('for-you');
  
  useEffect(() => {
    dispatch(fetchTweets());
  }, [dispatch]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Search:', searchQuery);
  }, [searchQuery]);

  const trends = [
    { tag: '#BuildInPublic', posts: '45.2K', category: 'Tech' },
    { tag: '#IndieHackers', posts: '32.1K', category: 'Startup' },
    { tag: '#DesignSystem', posts: '28.5K', category: 'Design' },
    { tag: '#AITools', posts: '67.8K', category: 'Technology' },
    { tag: '#ProductLaunch', posts: '19.3K', category: 'Business' },
  ];

  const topics = [
    { name: 'Technology', icon: '💻', color: 'from-blue-500/20 to-blue-500/0' },
    { name: 'Design', icon: '🎨', color: 'from-pink-500/20 to-pink-500/0' },
    { name: 'Startup', icon: '🚀', color: 'from-purple-500/20 to-purple-500/0' },
    { name: 'AI & ML', icon: '🤖', color: 'from-green-500/20 to-green-500/0' },
    { name: 'Marketing', icon: '📈', color: 'from-orange-500/20 to-orange-500/0' },
    { name: 'Productivity', icon: '⚡', color: 'from-yellow-500/20 to-yellow-500/0' },
  ];

  const tabs = [
    { id: 'for-you', label: 'For You', icon: Sparkles },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'topics', label: 'Topics', icon: Hash },
  ];

  return (
    <div className="space-y-4">
      {/* Header with Search */}
      <div className="rounded-2xl border border-white/5 bg-black/50 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-xl">
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-teal-400/80">Discover</p>
            <h2 className="text-2xl font-black text-white">Explore</h2>
            <p className="text-sm text-gray-400">Find new content and creators</p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Nexus..."
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] py-3 pl-12 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
            />
          </form>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] p-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-teal-500/20 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'for-you' && (
          <div className="space-y-4">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent"></div>
              </div>
            ) : tweets.length > 0 ? (
              tweets.map((tweet) => (
                <TweetCard key={tweet.id} tweet={tweet} onUpdate={() => dispatch(fetchTweets())} />
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 py-16 text-center">
                <p className="text-lg font-semibold text-white">No posts yet</p>
                <p className="text-sm text-gray-500">Check back later for new content</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'trending' && (
          <div className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-4">
              <h3 className="mb-4 text-lg font-bold text-white">Trending Now</h3>
              <div className="space-y-3">
                {trends.map((trend, idx) => (
                  <button
                    key={trend.tag}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-teal-400/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold text-gray-600">#{idx + 1}</span>
                      <div className="text-left">
                        <p className="text-xs uppercase tracking-wide text-gray-500">
                          {trend.category}
                        </p>
                        <p className="font-semibold text-white">{trend.tag}</p>
                        <p className="text-xs text-gray-500">{trend.posts} posts</p>
                      </div>
                    </div>
                    <TrendingUp className="h-5 w-5 text-teal-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'topics' && (
          <div className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-4">
              <h3 className="mb-4 text-lg font-bold text-white">Popular Topics</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {topics.map((topic) => (
                  <button
                    key={topic.name}
                    className={`rounded-2xl border border-white/5 bg-gradient-to-br ${topic.color} p-6 text-left transition-all hover:-translate-y-1 hover:border-teal-400/50`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{topic.icon}</span>
                      <span className="text-lg font-semibold text-white">{topic.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

