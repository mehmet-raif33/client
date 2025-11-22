'use client';

import { useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setLanguage,
  setTheme,
  updateNotificationSettings,
  updatePrivacySettings,
  Language,
  Theme,
} from '@/store/slices/settingsSlice';
import { motion } from 'framer-motion';
import {
  Globe,
  Moon,
  Bell,
  Lock,
  User,
  Check,
  ChevronRight,
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings);
  const [activeSection, setActiveSection] = useState<'language' | 'theme' | 'notifications' | 'privacy'>('language');

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const themes: { code: Theme; name: string; icon: typeof Moon }[] = [
    { code: 'dark', name: 'Dark', icon: Moon },
    { code: 'light', name: 'Light', icon: Moon },
    { code: 'auto', name: 'Auto', icon: Moon },
  ];

  const handleLanguageChange = useCallback((lang: Language) => {
    dispatch(setLanguage(lang));
    document.cookie = `NEXT_LOCALE=${lang}; path=/; max-age=31536000`;
    toast.success(`Language changed to ${languages.find(l => l.code === lang)?.name}`);
  }, [dispatch, languages]);

  const handleThemeChange = useCallback((theme: Theme) => {
    dispatch(setTheme(theme));
    toast.success(`Theme changed to ${theme}`);
  }, [dispatch]);

  const handleNotificationToggle = useCallback((key: string, value: boolean) => {
    dispatch(updateNotificationSettings({ [key]: value }));
    toast.success('Notification settings updated');
  }, [dispatch]);

  const handlePrivacyToggle = useCallback((key: string, value: any) => {
    dispatch(updatePrivacySettings({ [key]: value }));
    toast.success('Privacy settings updated');
  }, [dispatch]);

  const sections = [
    { id: 'language', name: 'Language', icon: Globe },
    { id: 'theme', name: 'Theme', icon: Moon },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Lock },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/5 bg-black/50 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-xl">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-teal-400/80">Configuration</p>
          <h2 className="text-2xl font-black text-white">Settings</h2>
          <p className="text-sm text-gray-400">Manage your account preferences and privacy</p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid gap-4 md:grid-cols-4">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-2">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as any)}
                className={cn(
                  'w-full flex items-center gap-3 rounded-2xl px-4 py-3 transition-all',
                  isActive
                    ? 'bg-teal-500/20 text-white border border-teal-500/30'
                    : 'bg-white/[0.02] text-gray-400 hover:bg-white/[0.05] hover:text-white border border-white/5'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{section.name}</span>
                {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6"
          >
            {/* Language Section */}
            {activeSection === 'language' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Language Preferences</h3>
                  <p className="text-sm text-gray-400">Choose your preferred language</p>
                </div>
                <div className="grid gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={cn(
                        'flex items-center justify-between rounded-2xl border p-4 transition-all',
                        settings.language === lang.code
                          ? 'border-teal-500/50 bg-teal-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium text-white">{lang.name}</span>
                      </div>
                      {settings.language === lang.code && (
                        <Check className="h-5 w-5 text-teal-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Theme Section */}
            {activeSection === 'theme' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Theme</h3>
                  <p className="text-sm text-gray-400">Customize your visual experience</p>
                </div>
                <div className="grid gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.code}
                      onClick={() => handleThemeChange(theme.code)}
                      className={cn(
                        'flex items-center justify-between rounded-2xl border p-4 transition-all',
                        settings.theme === theme.code
                          ? 'border-teal-500/50 bg-teal-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'rounded-full p-2',
                          theme.code === 'dark' && 'bg-gray-900',
                          theme.code === 'light' && 'bg-gray-100',
                          theme.code === 'auto' && 'bg-gradient-to-r from-gray-900 to-gray-100'
                        )}>
                          <theme.icon className="h-4 w-4 text-gray-400" />
                        </div>
                        <span className="font-medium text-white">{theme.name}</span>
                      </div>
                      {settings.theme === theme.code && (
                        <Check className="h-5 w-5 text-teal-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications Section */}
            {activeSection === 'notifications' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Notification Settings</h3>
                  <p className="text-sm text-gray-400">Control what you get notified about</p>
                </div>
                <div className="space-y-3">
                  {Object.entries(settings.notifications).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <span className="text-sm font-medium text-white capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <button
                        onClick={() => handleNotificationToggle(key, !value)}
                        className={cn(
                          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                          value ? 'bg-teal-500' : 'bg-gray-700'
                        )}
                      >
                        <span
                          className={cn(
                            'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                            value ? 'translate-x-6' : 'translate-x-1'
                          )}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Privacy Section */}
            {activeSection === 'privacy' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Privacy & Safety</h3>
                  <p className="text-sm text-gray-400">Manage your privacy settings</p>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">Profile Visibility</p>
                        <p className="text-xs text-gray-500">Who can see your profile</p>
                      </div>
                      <select
                        value={settings.privacy.profileVisibility}
                        onChange={(e) => handlePrivacyToggle('profileVisibility', e.target.value)}
                        className="rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 text-sm text-white focus:border-teal-400 focus:outline-none"
                      >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <span className="text-sm font-medium text-white">Show Email</span>
                    <button
                      onClick={() => handlePrivacyToggle('showEmail', !settings.privacy.showEmail)}
                      className={cn(
                        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                        settings.privacy.showEmail ? 'bg-teal-500' : 'bg-gray-700'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                          settings.privacy.showEmail ? 'translate-x-6' : 'translate-x-1'
                        )}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <span className="text-sm font-medium text-white">Show Followers</span>
                    <button
                      onClick={() => handlePrivacyToggle('showFollowers', !settings.privacy.showFollowers)}
                      className={cn(
                        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                        settings.privacy.showFollowers ? 'bg-teal-500' : 'bg-gray-700'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                          settings.privacy.showFollowers ? 'translate-x-6' : 'translate-x-1'
                        )}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

