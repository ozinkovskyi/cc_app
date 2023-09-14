import { IProfileState } from '../../models/storeModels/IProfile'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getProfile } from '../../services/api/profileApi'

const initialState: IProfileState = {
   username: null,
   avatar: null,
   bio: null,
   status: 'idle',
   error: null,
}

export const fetchProfile = createAsyncThunk(
   'profile/fetchProfile',
   async () => {
      const response = await getProfile()
      return response.data
   }
)

const profileSlice = createSlice({
   name: 'profile',
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchProfile.pending, (state) => {
            state.status = 'loading'
            state.error = null
         })
         .addCase(fetchProfile.fulfilled, (state, action) => {
            state.status = 'idle'
            state.username = action.payload.username
            state.avatar = action.payload.avatar
            state.bio = action.payload.bio
         })
         .addCase(fetchProfile.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.error.message || 'Failed to fetch profile'
         })
   },
})

export default profileSlice.reducer
