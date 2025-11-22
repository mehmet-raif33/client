'use client';

import { useMemo, useState, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useAppDispatch } from '@/store/hooks';
import { createTweet } from '@/store/slices/postsSlice';
import { Image as ImageIcon, Smile, Calendar, MapPin, Film, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ComposeTweet = () => {
  const dispatch = useAppDispatch();
  const [content, setContent] = useState('');
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const prompts = useMemo(
    () => ['Launch update', 'Need feedback', 'Weekend build', 'Mood board'],
    []
  );

  const characterProgress = useMemo(() => {
    if (!content.length) return 0;
    return Math.min((content.length / 280) * 100, 100);
  }, [content.length]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await dispatch(createTweet(content));
      setContent('');
      setIsFocused(false);
    } catch (error) {
      // Error is handled in the slice
    } finally {
      setLoading(false);
    }
  }, [content, dispatch]);

  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  }, []);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handlePromptClick = useCallback((prompt: string) => {
    setContent((prev) => (prev ? `${prev} ${prompt}` : prompt));
  }, []);

  if (!user) return null;

  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/[0.02] p-4 sm:p-6 transition-all duration-300 ${
        isFocused ? 'shadow-[0_35px_100px_rgba(15,118,110,0.25)] ring-1 ring-teal-400/40' : ''
      }`}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0 pt-1.5">
          <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500 p-[2px] shadow-lg shadow-teal-500/30">
            <img
              src={user.avatar}
              alt={user.username}
              className="h-full w-full rounded-full border-2 border-black object-cover"
            />
          </div>
        </div>
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="relative space-y-4">
            <AnimatePresence>
              {isFocused && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-6 left-0 text-[11px] font-semibold uppercase tracking-[0.4em] text-teal-400"
                >
                  Draft
                </motion.span>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              <textarea
                value={content}
                onChange={handleContentChange}
                onFocus={handleFocus}
                placeholder="Share what you're building or exploring..."
                className="w-full resize-none bg-transparent text-xl text-white placeholder:text-gray-500 focus:outline-none"
                rows={4}
              />

              <div className="flex flex-wrap gap-2">
                {prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handlePromptClick(prompt)}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400 transition hover:border-teal-400/40 hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
                <div className="flex gap-1 text-teal-500">
                  {[
                    { icon: ImageIcon, label: 'Media' },
                    { icon: Film, label: 'GIF' },
                    { icon: Smile, label: 'Emoji' },
                    { icon: Calendar, label: 'Schedule' },
                    { icon: MapPin, label: 'Location' },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="group rounded-full p-2 transition hover:bg-teal-500/10"
                      title={item.label}
                    >
                      <item.icon className="h-5 w-5" />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {content.length > 0 && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <div className="relative h-9 w-9">
                        <svg className="h-9 w-9 text-white/10" viewBox="0 0 36 36">
                          <path
                            className="text-white/10"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            d="M18 2.5a15.5 15.5 0 1 1 0 31 15.5 15.5 0 0 1 0-31z"
                          />
                          <path
                            className="text-teal-400"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            fill="none"
                            strokeLinecap="round"
                            d="M18 2.5a15.5 15.5 0 1 1 0 31 15.5 15.5 0 0 1 0-31z"
                            style={{
                              strokeDasharray: 97,
                              strokeDashoffset: 97 - (97 * characterProgress) / 100,
                              transition: 'stroke-dashoffset 0.3s ease',
                            }}
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white">
                          {content.length}
                        </span>
                      </div>
                      <span>/ 280</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={loading || !content.trim()}
                    className="rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-teal-500/30 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? 'Posting...' : 'Share'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ComposeTweet;
