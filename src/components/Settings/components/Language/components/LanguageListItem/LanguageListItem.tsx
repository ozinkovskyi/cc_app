import { LanguageFormControlLabel, LanguageFormWrapper } from './styles'
import LanguageLabel from './components/LanguageLabel'
import { Radio, useTheme } from '@mui/material'
import React from 'react'

interface LanguageListItemProps {
   label: string
   native: string
   code: string
   rtl: boolean
   onClick: () => void
}
const LanguageListItem: React.FC<LanguageListItemProps> = ({
   label,
   native,
   code,
   rtl,
   onClick,
}) => {
   const theme: any = useTheme()

   return (
      <LanguageFormWrapper onClick={onClick}>
         <LanguageFormControlLabel
            key={label}
            value={code}
            control={
               <Radio
                  sx={{
                     color: theme.palette?.purple.primary,
                     '&.Mui-checked': {
                        color: theme.palette?.purple.primary,
                     },
                  }}
                  disableRipple
               />
            }
            label={<LanguageLabel title={label} subtitle={native} rtl={rtl} />}
         />
      </LanguageFormWrapper>
   )
}

export default LanguageListItem
