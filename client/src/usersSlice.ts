import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export type User = { id: number; name: string; email: string }

export const fetchUsers = createAsyncThunk<User[]>('users/fetch', async () => {
  const res = await fetch(import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  return (await res.json()) as User[]
})

type UsersState = {
  items: User[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error?: string
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default usersSlice.reducer


