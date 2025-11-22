import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/lib/api';
import { toast } from 'react-hot-toast';

export interface Tweet {
  id: number;
  content: string;
  author: {
    id: number;
    username: string;
    avatar: string;
  };
  media?: string;
  likeCount: number;
  isLiked: boolean;
  createdAt: string;
}

interface PostsState {
  tweets: Tweet[];
  userTweets: Tweet[];
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = {
  tweets: [],
  userTweets: [],
  loading: false,
  error: null,
};

export const fetchTweets = createAsyncThunk(
  'posts/fetchTweets',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/tweets');
      return Array.isArray(data) ? data : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tweets');
    }
  }
);

export const fetchUserTweets = createAsyncThunk(
  'posts/fetchUserTweets',
  async (username: string, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/tweets/user/${username}`);
      return Array.isArray(data) ? data : [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user tweets');
    }
  }
);

export const createTweet = createAsyncThunk(
  'posts/createTweet',
  async (content: string, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/tweets', { content });
      toast.success('Tweet posted!');
      return data;
    } catch (error: any) {
      toast.error('Failed to post tweet');
      return rejectWithValue(error.response?.data?.message || 'Failed to create tweet');
    }
  }
);

export const likeTweet = createAsyncThunk(
  'posts/likeTweet',
  async (tweetId: number, { rejectWithValue }) => {
    try {
      await api.post(`/tweets/${tweetId}/like`);
      return tweetId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to like tweet');
    }
  }
);

export const deleteTweet = createAsyncThunk(
  'posts/deleteTweet',
  async (tweetId: number, { rejectWithValue }) => {
    try {
      await api.delete(`/tweets/${tweetId}`);
      toast.success('Tweet deleted');
      return tweetId;
    } catch (error: any) {
      toast.error('Failed to delete tweet');
      return rejectWithValue(error.response?.data?.message || 'Failed to delete tweet');
    }
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearTweets: (state) => {
      state.tweets = [];
      state.userTweets = [];
      state.error = null;
    },
    optimisticLike: (state, action: PayloadAction<number>) => {
      const tweet = state.tweets.find(t => t.id === action.payload);
      if (tweet) {
        tweet.isLiked = !tweet.isLiked;
        tweet.likeCount += tweet.isLiked ? 1 : -1;
      }
      const userTweet = state.userTweets.find(t => t.id === action.payload);
      if (userTweet) {
        userTweet.isLiked = !userTweet.isLiked;
        userTweet.likeCount += userTweet.isLiked ? 1 : -1;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch Tweets
    builder
      .addCase(fetchTweets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTweets.fulfilled, (state, action) => {
        state.loading = false;
        state.tweets = action.payload;
      })
      .addCase(fetchTweets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.tweets = [];
      });

    // Fetch User Tweets
    builder
      .addCase(fetchUserTweets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserTweets.fulfilled, (state, action) => {
        state.loading = false;
        state.userTweets = action.payload;
      })
      .addCase(fetchUserTweets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.userTweets = [];
      });

    // Create Tweet
    builder
      .addCase(createTweet.fulfilled, (state, action) => {
        state.tweets.unshift(action.payload);
      });

    // Like Tweet
    builder
      .addCase(likeTweet.fulfilled, (state, action) => {
        const tweetId = action.payload;
        const tweet = state.tweets.find(t => t.id === tweetId);
        if (tweet) {
          tweet.isLiked = !tweet.isLiked;
          tweet.likeCount += tweet.isLiked ? 1 : -1;
        }
        const userTweet = state.userTweets.find(t => t.id === tweetId);
        if (userTweet) {
          userTweet.isLiked = !userTweet.isLiked;
          userTweet.likeCount += userTweet.isLiked ? 1 : -1;
        }
      });

    // Delete Tweet
    builder
      .addCase(deleteTweet.fulfilled, (state, action) => {
        state.tweets = state.tweets.filter(t => t.id !== action.payload);
        state.userTweets = state.userTweets.filter(t => t.id !== action.payload);
      });
  },
});

export const { clearTweets, optimisticLike } = postsSlice.actions;
export default postsSlice.reducer;

