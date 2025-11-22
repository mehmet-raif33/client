import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/lib/api';

interface ProfileUser {
  id: number;
  username: string;
  email: string;
  avatar: string;
  bio?: string;
  coverImage?: string;
  followerCount: number;
  followingCount: number;
  tweetCount: number;
  isFollowing: boolean;
  createdAt: string;
}

interface UserState {
  profile: ProfileUser | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  loading: false,
  error: null,
};

export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (username: string, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/users/${username}`);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);

export const followUser = createAsyncThunk(
  'user/follow',
  async (userId: number, { rejectWithValue }) => {
    try {
      await api.post(`/users/${userId}/follow`);
      return userId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to follow user');
    }
  }
);

export const unfollowUser = createAsyncThunk(
  'user/unfollow',
  async (userId: number, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${userId}/follow`);
      return userId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to unfollow user');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Profile
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Follow User
    builder
      .addCase(followUser.fulfilled, (state) => {
        if (state.profile) {
          state.profile.isFollowing = true;
          state.profile.followerCount += 1;
        }
      });

    // Unfollow User
    builder
      .addCase(unfollowUser.fulfilled, (state) => {
        if (state.profile) {
          state.profile.isFollowing = false;
          state.profile.followerCount -= 1;
        }
      });
  },
});

export const { clearProfile } = userSlice.actions;
export default userSlice.reducer;

