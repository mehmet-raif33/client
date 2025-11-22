'use client';

import { createContext, useContext, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  checkAuth,
  login as loginAction,
  register as registerAction,
  logout as logoutAction,
  updateUser as updateUserAction,
  User,
} from '@/store/slices/authSlice';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  const { user, loading, isAuthenticated } = useAppSelector((state) => state.auth);
  const router = useRouter();

  // Check auth on mount
  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  const login = useCallback(async (email: string, password: string) => {
    const result = await dispatch(loginAction({ email, password }));
    if (loginAction.fulfilled.match(result)) {
      router.push('/');
    } else if (loginAction.rejected.match(result)) {
      // Error is already handled in authSlice with toast
      throw new Error(result.payload as string);
    }
  }, [dispatch, router]);

  const register = useCallback(async (username: string, email: string, password: string) => {
    const result = await dispatch(registerAction({ username, email, password }));
    if (registerAction.fulfilled.match(result)) {
      router.push('/');
    } else if (registerAction.rejected.match(result)) {
      // Error is already handled in authSlice with toast
      throw new Error(result.payload as string);
    }
  }, [dispatch, router]);

  const loginWithGoogle = useCallback(() => {
    localStorage.setItem('auth_redirect', window.location.pathname);
    window.location.href = 'http://localhost:5000/api/auth/google';
  }, []);

  const logout = useCallback(() => {
    dispatch(logoutAction());
    router.push('/login');
  }, [dispatch, router]);

  const updateUser = useCallback((userData: Partial<User>) => {
    dispatch(updateUserAction(userData));
  }, [dispatch]);

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated,
    login,
    register,
    loginWithGoogle,
    logout,
    updateUser,
  }), [user, loading, isAuthenticated, login, register, loginWithGoogle, logout, updateUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
