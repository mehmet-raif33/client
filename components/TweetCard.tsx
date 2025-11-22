'use client';

import { useState, useCallback } from 'react';
import { Heart, MessageCircle, Repeat, Share, BarChart2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppDispatch } from '@/store/hooks';
import { likeTweet, optimisticLike } from '@/store/slices/postsSlice';
import { toast } from 'react-hot-toast';

interface TweetProps {
  tweet: any;
  onUpdate?: () => void;
}

const TweetCard = ({ tweet }: TweetProps) => {
  const dispatch = useAppDispatch();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLike = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAnimating) return;
    setIsAnimating(true);
    
    try {
      // Optimistic update
      dispatch(optimisticLike(tweet.id));
      // API call
      await dispatch(likeTweet(tweet.id));
    } catch (error) {
      // Revert on error
      dispatch(optimisticLike(tweet.id));
      toast.error('Something went wrong');
    } finally {
        setTimeout(() => setIsAnimating(false), 1000);
    }
  }, [isAnimating, tweet.id, dispatch]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-5 shadow-[0_20px_60px_rgba(2,6,23,0.55)] transition-all hover:border-white/15 hover:bg-white/[0.04]"
    >
      <div className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(circle at top, rgba(45,212,191,0.12), transparent 55%)' }} />
      <div className="relative flex gap-4">
        <div className="flex-shrink-0">
          <img
            src={tweet.author.avatar || 'https://via.placeholder.com/50'}
            alt={tweet.author.username}
            className="h-11 w-11 rounded-full bg-gray-800 object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="truncate font-semibold text-white hover:underline">
              {tweet.author.username}
            </span>
            <span className="truncate text-gray-500">@{tweet.author.username}</span>
            <span className="text-gray-600">·</span>
            <span className="text-gray-400">
              {formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: false })}
            </span>
            <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-teal-300">
              live
            </span>
          </div>

          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-white">
            {tweet.content}
          </p>

          {tweet.media && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/5">
              <img src={tweet.media} alt="Tweet media" className="max-h-[500px] w-full object-cover" />
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 text-gray-400">
            {['Product', 'Design', 'Build'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-2 text-gray-500">
            <button className="flex items-center gap-1 rounded-full px-2 py-1 transition hover:bg-white/5 hover:text-teal-400">
              <MessageCircle className="h-4.5 w-4.5" />
              <span className="text-xs">24</span>
            </button>

            <button className="flex items-center gap-1 rounded-full px-2 py-1 transition hover:bg-white/5 hover:text-green-400">
              <Repeat className="h-4.5 w-4.5" />
              <span className="text-xs">5</span>
            </button>

            <button
              onClick={handleLike}
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-1 transition",
                tweet.isLiked ? "text-pink-500" : "hover:bg-white/5 hover:text-pink-400"
              )}
            >
              <div className="relative rounded-full p-2">
                <Heart
                  className={cn("h-4.5 w-4.5 transition", tweet.isLiked && "scale-110 fill-current")}
                />
                {tweet.isLiked && (
                  <motion.span
                    initial={{ opacity: 0.8, scale: 0.6 }}
                    animate={{ opacity: 0, scale: 1.6 }}
                    className="absolute inset-0 rounded-full bg-pink-500/30"
                  />
                )}
              </div>
              <span className="text-xs">{tweet.likeCount}</span>
            </button>

            <button className="flex items-center gap-1 rounded-full px-2 py-1 transition hover:bg-white/5 hover:text-blue-400">
              <BarChart2 className="h-4.5 w-4.5" />
              <span className="text-xs">1.2k</span>
            </button>

            <button className="flex items-center gap-1 rounded-full px-2 py-1 transition hover:bg-white/5 hover:text-teal-400">
              <Share className="h-4.5 w-4.5" />
              <span className="text-xs">Share</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TweetCard;
