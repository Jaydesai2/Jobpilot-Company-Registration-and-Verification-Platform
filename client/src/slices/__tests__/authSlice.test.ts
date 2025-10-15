import { describe, it, expect } from 'vitest';
import authSlice, { signInWithEmail, signUpWithEmail, signOut, verifyOTP } from '../authSlice';

describe('authSlice', () => {
  const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  };

  it('should return the initial state', () => {
    expect(authSlice(undefined, { type: 'unknown' } as any)).toEqual(initialState);
  });

  it('should handle signInWithEmail.pending', () => {
    const action = { type: signInWithEmail.pending.type };
    const state = authSlice(initialState as any, action as any);
    expect(state.isLoading).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should handle signInWithEmail.fulfilled', () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      full_name: 'Test User',
    };
    const mockToken = 'mock-token';
    const action = {
      type: signInWithEmail.fulfilled.type,
      payload: { user: mockUser, token: mockToken },
    };
    const state = authSlice(initialState as any, action as any);
    expect(state.user).toEqual(mockUser);
    expect(state.token).toBe(mockToken);
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe(null);
  });

  it('should handle signInWithEmail.rejected', () => {
    const action = {
      type: signInWithEmail.rejected.type,
      error: { message: 'Login failed' },
    };
    const state = authSlice(initialState as any, action as any);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Login failed');
  });

  it('should handle signOut.fulfilled', () => {
    const stateWithUser = {
      ...initialState,
      user: { id: 1, email: 'test@example.com', full_name: 'Test User' },
      token: 'mock-token',
      isAuthenticated: true,
    };
    const action = { type: signOut.fulfilled.type, payload: {} };
    const state = authSlice(stateWithUser as any, action as any);
    expect(state.user).toBe(null);
    expect(state.token).toBe(null);
    expect(state.isAuthenticated).toBe(false);
  });

  it('should handle verifyOTP.fulfilled', () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      full_name: 'Test User',
      is_mobile_verified: true,
    };
    const action = {
      type: verifyOTP.fulfilled.type,
      payload: { user: mockUser },
    };
    const state = authSlice(initialState as any, action as any);
    expect(state.user).toEqual(mockUser);
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
  });
});
