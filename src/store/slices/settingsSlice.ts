import { ISettingsState } from '../../models/storeModels/ISettings'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'

const initialState: ISettingsState = {
   isSettings: false,
}

const settingsSlice = createSlice({
   name: 'settings',
   initialState,
   reducers: {
      toggleSettings: (state, action: PayloadAction<boolean>) => {
         state.isSettings = action.payload
      },
   },
})

export const getIsSettings = (state: IGlobalState) => state.settings.isSettings
export const { toggleSettings } = settingsSlice.actions

export default settingsSlice.reducer
