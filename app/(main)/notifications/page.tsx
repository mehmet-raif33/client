'use client';

import { useEffect, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchNotifications,
  markAsRead,
  markAllAsRead,
} from '@/store/slices/notificationsSlice';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  UserPlus,
  AtSign,
  MessageCircle,
  Repeat,
  CheckCheck,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

export default function NotificationsPage() {
  const dispatch = useAppDispatch();
  const { notifications, unreadCount, loading } = useAppSelector(
    (state) => state.notifications
  );
  const [filter, setFilter] = useState<'all' | 'mentions' | 'follows' | 'likes'>('all');

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const handleMarkAsRead = useCallback(
    (id: number) => {
      dispatch(markAsRead(id));
    },
    [dispatch]
  );

  const handleMarkAllAsRead = useCallback(() => {
    dispatch(markAllAsRead());
  }, [dispatch]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="h-5 w-5 text-pink-500" />;
      case 'follow':
        return <UserPlus className="h-5 w-5 text-teal-500" />;
      case 'mention':
        return <AtSign className="h-5 w-5 text-blue-500" />;
      case 'comment':
        return <MessageCircle className="h-5 w-5 text-purple-500" />;
      case 'retweet':
        return <Repeat className="h-5 w-5 text-green-500" />;
      default:
        return null;
    }
  };

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === 'all') return true;
    if (filter === 'mentions') return notif.type === 'mention';
    if (filter === 'follows') return notif.type === 'follow';
    if (filter === 'likes') return notif.type === 'like';
    return true;
  });

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'mentions', label: 'Mentions' },
    { id: 'follows', label: 'Follows' },
    { id: 'likes', label: 'Likes' },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/5 bg-black/50 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-teal-400/80">Updates</p>
            <h2 className="text-2xl font-black text-white">Notifications</h2>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-400">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm font-semibold text-white transition hover:border-teal-400/60 hover:text-teal-200"
            >
              <CheckCheck className="h-4 w-4" />
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] p-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
              filter === f.id
                ? 'bg-teal-500/20 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent"></div>
          </div>
        ) : filteredNotifications.length > 0 ? (
          <AnimatePresence>
            {filteredNotifications.map((notif, idx) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={notif.link || '#'}
                  onClick={() => !notif.isRead && handleMarkAsRead(notif.id)}
                  className={`group block rounded-3xl border transition-all hover:border-teal-400/30 ${
                    notif.isRead
                      ? 'border-white/5 bg-white/[0.02]'
                      : 'border-teal-500/20 bg-teal-500/5'
                  }`}
                >
                  <div className="flex gap-4 p-4">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <img
                          src={notif.actor.avatar}
                          alt={notif.actor.username}
                          className="h-10 w-10 rounded-full"
                        />
                        <div className="absolute -bottom-1 -right-1 rounded-full bg-black p-1">
                          {getNotificationIcon(notif.type)}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="text-sm text-white">
                            <span className="font-semibold hover:underline">
                              @{notif.actor.username}
                            </span>{' '}
                            <span className="text-gray-400">{notif.content}</span>
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                        {!notif.isRead && (
                          <div className="h-2 w-2 flex-shrink-0 rounded-full bg-teal-500"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/50">
              <Heart className="h-8 w-8 text-gray-600" />
            </div>
            <p className="text-lg font-semibold text-white">No notifications yet</p>
            <p className="text-sm text-gray-500">
              When someone interacts with you, you'll see it here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

