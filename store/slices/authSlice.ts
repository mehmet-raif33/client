import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/lib/api';
import { toast } from 'react-hot-toast';

export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string;
  bio?: string;
  coverImage?: string;
  followerCount?: number;
  followingCount?: number;
  tweetCount?: number;
  createdAt?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  isAuthenticated: false,
  error: null,
};

// Async Thunks
export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      
      const { data } = await api.get('/auth/me');
      return { user: data, token };
    } catch (error: any) {
      localStorage.removeItem('token');
      return rejectWithValue(error.response?.data?.message || 'Failed to authenticate');
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      console.log('📤 Sending login request:', { email, password: '***' });
      const { data } = await api.post('/auth/login', { email, password });
      console.log('📥 Login response received:', data);
      
      // Validate response structure
      if (!data.token) {
        console.error('❌ Response missing token:', data);
        return rejectWithValue('Invalid response: missing token');
      }
      
      if (!data.user) {
        console.error('❌ Response missing user:', data);
        return rejectWithValue('Invalid response: missing user');
      }
      
      localStorage.setItem('token', data.token);
      return data;
    } catch (error: any) {
      console.error('❌ Login API error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (
    { username, email, password }: { username: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      console.log('📤 Sending register request:', { username, email, password: '***' });
      const { data } = await api.post('/auth/register', { username, email, password });
      console.log('📥 Register response received:', data);
      
      // Validate response structure
      if (!data.token) {
        console.error('❌ Response missing token:', data);
        return rejectWithValue('Invalid response: missing token');
      }
      
      if (!data.user) {
        console.error('❌ Response missing user:', data);
        return rejectWithValue('Invalid response: missing user');
      }
      
      localStorage.setItem('token', data.token);
      return data;
    } catch (error: any) {
      console.error('❌ Register API error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Check Auth
    builder
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      });

    // Login
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        
        // Safe access to username
        const username = action.payload?.user?.username || 'User';
        toast.success(`Welcome back, ${username}!`);
        console.log('✅ Login successful:', action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        toast.error(action.payload as string);
        console.log('❌ Login failed:', action.payload);
      });

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        console.log('🎉 Register response:', action.payload);
        
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        
        // Safe access to username
        const username = action.payload?.user?.username || 'User';
        toast.success(`Welcome, ${username}!`);
        console.log('✅ Register successful:', action.payload);
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        toast.error(action.payload as string);
        console.log('❌ Register failed:', action.payload);
      });

    // Logout
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      toast.success('Logged out successfully');
    });
  },
});

export const { updateUser, clearError } = authSlice.actions;
export default authSlice.reducer;

