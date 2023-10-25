import {
   DivideLine,
   SettingsDeleteItemContainer,
   SettingsDeleteWrapper,
} from './styles'
import { ModalTypes } from '../../../../../../models/storeModels/IModal'
import { deleteAccount } from '../../../../../../store/slices/userSlice'
import { openModal } from '../../../../../../store/slices/modalSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { IMenuItem } from '../../SettingsList'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import { DeleteIco } from '../../styles'
import debounce from 'lodash.debounce'
import React from 'react'

const SettingsDeleteItem: React.FC = () => {
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const debouncedDeleteAccount = debounce(() => {
      dispatch(deleteAccount())
         .then((res) => {
            if (res.type === 'user/delete/fulfilled') {
               window.location.reload()
            }
         })
         .catch((e) => {
            console.error(e)
         })
   }, 1000)

   const handleDeleteModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.DELETE_ACCOUNT,
            onClick: debouncedDeleteAccount,
            modalBody: {
               title: 'Delete Account',
               children:
                  'are you sure to delete account? all information will be deleted',
            },
         })
      )
   }

   const { icon, text, onClick }: IMenuItem = {
      icon: <DeleteIco />,
      text: 'Delete account',
      onClick: handleDeleteModal,
   }

   return (
      <SettingsDeleteWrapper>
         <DivideLine />
         <SettingsDeleteItemContainer onClick={onClick}>
            {icon} <Typography variant={'body1'}>{text}</Typography>
         </SettingsDeleteItemContainer>
      </SettingsDeleteWrapper>
   )
}

export default SettingsDeleteItem
