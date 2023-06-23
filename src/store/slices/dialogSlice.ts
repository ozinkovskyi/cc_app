import { IDialogState } from '../../models/storeModels/IDialog'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

const initialState: IDialogState = {
   list: [],
}

const dialogSlice = createSlice({
   name: 'dialog',
   initialState,
   reducers: {
      setNewChat: (state, action: PayloadAction<string>) => {
         const dialogName: string = action.payload
         const existingDialog = state.list.find(
            (item) => item.dialogName === dialogName
         )

         if (!existingDialog) {
            state.list.push({
               dialogName,
               messages: [],
            })
         }
      },
   },
})

export const { setNewChat } = dialogSlice.actions
export default dialogSlice.reducer
