'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, LogOut, Bell, Mail, Hash, PenLine, MoreHorizontal } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useMemo, useCallback } from 'react';

const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigation = useMemo(() => {
    if (!user) return [];
    return [
      { name: 'Home', href: '/', icon: Home },
      { name: 'Explore', href: '/explore', icon: Hash },
      { name: 'Notifications', href: '/notifications', icon: Bell },
      { name: 'Messages', href: '/messages', icon: Mail },
      { name: 'Profile', href: `/${user.username}`, icon: User },
    ];
  }, [user]);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  if (!user) return null;

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-20 lg:w-72 border-r border-white/10 bg-black/40 backdrop-blur-2xl shadow-[0_20px_80px_rgba(2,6,23,0.65)] overflow-y-auto">
      <div className="flex flex-col min-h-full justify-between px-3 py-6 sm:px-4">
        <div className="flex flex-col gap-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center justify-center rounded-2xl border border-white/5 px-3 py-2 lg:justify-start">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 via-sky-400 to-blue-500 text-xl font-bold text-white shadow-lg shadow-teal-500/40 transition-all duration-500 group-hover:scale-105">
            <span>N</span>
            <div className="absolute inset-0 rounded-2xl border border-white/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="ml-4 hidden lg:flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight text-white">Nexus</h1>
            <span className="text-xs uppercase tracking-widest text-teal-300/80">
              beta
            </span>
          </div>
        </Link>
        
        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative"
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute inset-0 hidden rounded-2xl border border-teal-500/50 bg-gradient-to-r from-teal-500/20 via-teal-500/10 to-transparent shadow-[0_10px_35px_rgba(45,212,191,0.25)] lg:block"
                  />
                )}

                <div
                  className={cn(
                    "relative z-10 flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-200 ease-out",
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-6 w-6 transition-transform duration-300",
                      isActive && "scale-105 text-teal-300"
                    )}
                  />
                  <span className="hidden text-lg font-medium lg:block">{item.name}</span>
                </div>
                {isActive && (
                    <motion.div
                        layoutId="sidebar-indicator"
                        className="absolute left-2 h-1 w-1 rounded-full bg-teal-400 lg:hidden"
                    />
                )}
              </Link>
            );
          })}

          {/* More Button (Mockup) */}
          <button className="flex items-center gap-4 p-3 rounded-full text-gray-400 hover:bg-white/5 hover:text-white transition-all duration-200">
             <MoreHorizontal className="h-7 w-7" />
             <span className="hidden lg:block text-lg">More</span>
          </button>
        </nav>

        {/* Post Button */}
        <button className="group mt-4 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-teal-500 via-sky-500 to-blue-500 py-3.5 font-semibold text-white shadow-lg shadow-teal-500/30 transition-all duration-300 hover:scale-[1.015] active:scale-95">
            <PenLine className="h-6 w-6 lg:hidden" />
            <span className="hidden text-lg lg:inline">Create</span>
            <span className="hidden text-xs uppercase tracking-[0.3em] opacity-70 lg:inline">
              post
            </span>
        </button>
        </div>

        {/* User Profile */}
        <div className="mt-auto">
        <button
            onClick={handleLogout}
            className="group flex w-full items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-2 py-3 transition-all duration-200 hover:bg-white/10"
        >
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10 bg-gray-900">
                 <img src={user.avatar} alt="" className="h-full w-full object-cover" />
                 <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]"></span>
            </div>
            <div className="hidden lg:block text-left flex-1">
                <p className="text-sm font-semibold text-white truncate group-hover:text-teal-300 transition-colors">{user.username}</p>
                <p className="text-xs text-gray-500 truncate">@{user.username}</p>
            </div>
            <LogOut className="hidden h-5 w-5 text-gray-500 transition-colors group-hover:text-red-400 lg:block" />
        </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
