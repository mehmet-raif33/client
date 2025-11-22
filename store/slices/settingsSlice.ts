import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Language = 'en' | 'tr' | 'es' | 'fr' | 'de';
export type Theme = 'dark' | 'light' | 'auto';

interface SettingsState {
  language: Language;
  theme: Theme;
  notifications: {
    email: boolean;
    push: boolean;
    mentions: boolean;
    follows: boolean;
    likes: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'private';
    showEmail: boolean;
    showFollowers: boolean;
  };
}

const initialState: SettingsState = {
  language: 'en',
  theme: 'dark',
  notifications: {
    email: true,
    push: true,
    mentions: true,
    follows: true,
    likes: false,
  },
  privacy: {
    profileVisibility: 'public',
    showEmail: false,
    showFollowers: true,
  },
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },
    updateNotificationSettings: (
      state,
      action: PayloadAction<Partial<SettingsState['notifications']>>
    ) => {
      state.notifications = { ...state.notifications, ...action.payload };
    },
    updatePrivacySettings: (
      state,
      action: PayloadAction<Partial<SettingsState['privacy']>>
    ) => {
      state.privacy = { ...state.privacy, ...action.payload };
    },
    resetSettings: () => initialState,
  },
});

export const {
  setLanguage,
  setTheme,
  updateNotificationSettings,
  updatePrivacySettings,
  resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;

