'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import TweetCard from '@/components/TweetCard';
import { ArrowLeft, Calendar, MapPin, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUserProfile, followUser, unfollowUser } from '@/store/slices/userSlice';
import { fetchUserTweets } from '@/store/slices/postsSlice';

export default function ProfilePage() {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const dispatch = useAppDispatch();
  
  const { profile, loading } = useAppSelector((state) => state.user);
  const { userTweets } = useAppSelector((state) => state.posts);
  
  const [activeTab, setActiveTab] = useState('posts');

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
  }, []);

  useEffect(() => {
    if (username) {
      dispatch(fetchUserProfile(username as string));
      dispatch(fetchUserTweets(username as string));
    }
  }, [username, dispatch]);

  const handleFollow = useCallback(async () => {
    if (!profile) return;
    try {
      if (profile.isFollowing) {
        await dispatch(unfollowUser(profile.id));
        toast.success(`Unfollowed @${profile.username}`);
      } else {
        await dispatch(followUser(profile.id));
        toast.success(`Following @${profile.username}`);
      }
    } catch (error) {
      toast.error('Action failed');
    }
  }, [profile, dispatch]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
    </div>
  );
  
  if (!profile) return <div className="flex justify-center p-8 text-gray-500">User not found</div>;

  const tabs = [
      { id: 'posts', label: 'Posts' },
      { id: 'replies', label: 'Replies' },
      { id: 'highlights', label: 'Highlights' },
      { id: 'media', label: 'Media' },
      { id: 'likes', label: 'Likes' },
  ];

  return (
    <div>
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-black/70 backdrop-blur-md px-4 py-2 flex items-center gap-6 border-b border-white/5">
        <Link href="/" className="p-2 hover:bg-white/10 rounded-full transition-colors group">
            <ArrowLeft className="h-5 w-5 text-white group-hover:text-teal-500" />
        </Link>
        <div>
            <h2 className="text-lg font-bold text-white leading-5">{profile.username}</h2>
            <p className="text-xs text-gray-500">{profile.tweetCount || 0} posts</p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative pb-4 border-b border-white/10">
        {/* Cover Image */}
        <div className="h-48 bg-gray-800 w-full overflow-hidden relative">
            {profile.coverImage ? (
                <img src={profile.coverImage} alt="Cover" className="w-full h-full object-cover" />
            ) : (
                <div className="w-full h-full bg-gradient-to-r from-gray-800 to-gray-900"></div>
            )}
        </div>
        
        {/* Avatar & Actions */}
        <div className="px-4 relative flex justify-between items-start">
            <div className="-mt-[4.5rem] mb-3">
                <div className="h-36 w-36 rounded-full border-[4px] border-black bg-black overflow-hidden shadow-2xl">
                    <img src={profile.avatar} alt={profile.username} className="w-full h-full object-cover" />
                </div>
            </div>
            <div className="mt-3">
                {currentUser && currentUser.username !== profile.username && (
                    <button
                        onClick={handleFollow}
                        className={cn(
                            "px-6 py-2 rounded-full font-bold text-sm border transition-all duration-200 transform active:scale-95",
                            profile.isFollowing 
                            ? 'border-gray-600 text-white hover:border-red-500/50 hover:text-red-500 hover:bg-red-900/10'
                            : 'bg-white text-black border-white hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                        )}
                    >
                        {profile.isFollowing ? 'Following' : 'Follow'}
                    </button>
                )}
                {currentUser && currentUser.username === profile.username && (
                    <button className="px-4 py-1.5 rounded-full font-bold text-sm border border-gray-600 text-white hover:bg-white/5 transition-colors">
                        Edit Profile
                    </button>
                )}
            </div>
        </div>

        {/* Bio Info */}
        <div className="px-4 space-y-3">
            <div>
                <h1 className="text-xl font-extrabold text-white">{profile.username}</h1>
                <p className="text-gray-500 text-sm">@{profile.username}</p>
            </div>
            
            <p className="text-white leading-relaxed max-w-2xl">
                {profile.bio || "No bio yet."}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-500 text-sm">
                <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>Turkey</span>
                </div>
                <div className="flex items-center gap-1">
                    <LinkIcon className="h-4 w-4" />
                    <a href="#" className="text-teal-500 hover:underline">nexus.app</a>
                </div>
                <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Joined {new Date(profile.createdAt).toLocaleDateString()}</span>
                </div>
            </div>

            <div className="flex gap-4 text-sm pt-1">
                <div className="flex gap-1 hover:underline cursor-pointer group">
                    <span className="font-bold text-white group-hover:text-white">{profile.followingCount || 0}</span>
                    <span className="text-gray-500 group-hover:text-gray-400">Following</span>
                </div>
                <div className="flex gap-1 hover:underline cursor-pointer group">
                    <span className="font-bold text-white group-hover:text-white">{profile.followerCount || 0}</span>
                    <span className="text-gray-500 group-hover:text-gray-400">Followers</span>
                </div>
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-[53px] z-10 bg-black/70 backdrop-blur-md border-b border-white/10 mt-2">
          <div className="flex w-full">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className="flex-1 relative h-[53px] hover:bg-white/5 transition-colors"
                >
                    <div className="flex items-center justify-center h-full">
                        <span className={cn(
                            "font-medium text-[15px] transition-colors",
                            activeTab === tab.id ? "text-white font-bold" : "text-gray-500"
                        )}>
                            {tab.label}
                        </span>
                    </div>
                    {activeTab === tab.id && (
                        <motion.div
                            layoutId="profile-tab-indicator"
                            className="absolute bottom-0 left-0 right-0 h-[4px] bg-teal-500 rounded-full mx-auto w-[60px]"
                        />
                    )}
                </button>
            ))}
          </div>
      </div>

      <div className="pb-8 min-h-[50vh]">
        {Array.isArray(userTweets) && userTweets.length > 0 ? (
          userTweets.map((tweet: any) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="bg-gray-900/50 p-4 rounded-full mb-4">
              <ImageIcon className="h-8 w-8 text-gray-600" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">No posts yet</h3>
            <p className="text-gray-500 max-w-xs">When this user posts, their Tweets will show up here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
