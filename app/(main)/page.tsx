'use client';

import { useEffect, useMemo, useCallback } from 'react';
import TweetCard from '@/components/TweetCard';
import ComposeTweet from '@/components/ComposeTweet';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTweets } from '@/store/slices/postsSlice';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { tweets, loading } = useAppSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchTweets());
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchTweets());
  }, [dispatch]);

  const highlightCards = useMemo(() => ([
    { label: 'Creators online', value: '2.4K', change: '+12%' },
    { label: 'Moments shared today', value: '18.9K', change: '+8%' },
    { label: 'Communities buzzing', value: '312', change: '+3%' },
    { label: 'Live prompts', value: '46', change: 'New' },
  ]), []);

  const curatedTopics = [
    { title: 'Night builders', description: 'Shipping after sunset', color: 'from-purple-500/20 to-purple-500/0' },
    { title: 'Design labs', description: 'Micro UI studies', color: 'from-emerald-500/20 to-emerald-500/0' },
    { title: 'Indie dev log', description: 'Teardown threads', color: 'from-sky-500/20 to-sky-500/0' },
  ];

  const LoadingSkeleton = () => (
    <div className="animate-pulse rounded-3xl border border-white/5 bg-white/5 p-5">
      <div className="flex gap-3">
        <div className="h-10 w-10 rounded-full bg-white/10" />
        <div className="flex-1 space-y-3">
          <div className="h-3 w-1/3 rounded-full bg-white/10" />
          <div className="h-3 w-1/2 rounded-full bg-white/5" />
          <div className="h-3 w-2/3 rounded-full bg-white/5" />
        </div>
      </div>
      <div className="mt-5 space-y-3">
        <div className="h-3 w-full rounded-full bg-white/5" />
        <div className="h-3 w-5/6 rounded-full bg-white/5" />
        <div className="h-3 w-3/4 rounded-full bg-white/5" />
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 rounded-2xl border border-white/5 bg-black/50 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-teal-400/80">now</p>
            <h2 className="text-2xl font-black text-white">Home</h2>
            <p className="text-sm text-gray-400">Curated by who you follow & topics you love.</p>
          </div>
          <button
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-teal-400/60 hover:text-teal-200"
            onClick={handleRefresh}
          >
            Refresh feed
          </button>
        </div>
      </div>

      <section className="grid gap-2 sm:gap-3 sm:grid-cols-2">
        {highlightCards.map((card, idx) => (
          <div
            key={card.label}
            className="rounded-3xl border border-white/5 bg-white/[0.04] p-4 shadow-[0_10px_45px_rgba(2,6,23,0.45)]"
          >
            <p className="text-xs uppercase tracking-widest text-gray-500">{card.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">{card.value}</span>
              <span className="text-xs text-teal-400">{card.change}</span>
            </div>
            <div className="mt-3 h-1 rounded-full bg-white/10">
              <div
                className="h-1 rounded-full bg-gradient-to-r from-teal-400 to-sky-500"
                style={{ width: `${60 + idx * 10}%` }}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-2 sm:gap-3 sm:grid-cols-3">
        {curatedTopics.map((topic) => (
          <button
            key={topic.title}
            className={`rounded-3xl border border-white/5 bg-gradient-to-br ${topic.color} px-4 py-5 text-left transition hover:translate-y-[-2px] hover:border-teal-400/50`}
          >
            <p className="text-sm font-semibold text-white">{topic.title}</p>
            <p className="text-xs text-gray-400">{topic.description}</p>
          </button>
        ))}
      </section>
      
      <ComposeTweet />
      
      <div className="space-y-4 pb-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, idx) => <LoadingSkeleton key={idx} />)
        ) : tweets.length > 0 ? (
          tweets.map((tweet: any) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 py-16 text-center">
            <p className="text-lg font-semibold text-white">Feed is warming up</p>
            <p className="text-sm text-gray-500">Be the first to start a conversation today.</p>
          </div>
        )}
      </div>
    </div>
  );
}

