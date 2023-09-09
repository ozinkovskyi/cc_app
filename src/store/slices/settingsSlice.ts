import { ISettingsState } from '../../models/storeModels/ISettings'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'

const initialState: ISettingsState = {
   isSettings: false,
   isProfile: false,
}

const settingsSlice = createSlice({
   name: 'settings',
   initialState,
   reducers: {
      toggleSettings: (state, action: PayloadAction<boolean>) => {
         state.isSettings = action.payload
      },
      toggleProfile: (state, action: PayloadAction<boolean>) => {
         state.isProfile = action.payload
      },
   },
})

export const getIsSettings = (state: IGlobalState) => state.settings.isSettings
export const getIsProfile = (state: IGlobalState) => state.settings.isProfile
export const { toggleSettings, toggleProfile } = settingsSlice.actions

export default settingsSlice.reducer
