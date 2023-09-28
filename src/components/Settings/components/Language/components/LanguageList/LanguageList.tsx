import { LanguageFormControl, LanguageRadioGroup } from './styles'
import { LANGUAGES } from '../../../../../../constants'
import LanguageListItem from '../LanguageListItem'
import { useTranslation } from 'react-i18next'
import React from 'react'

const LanguageList: React.FC = React.memo(() => {
   const { i18n } = useTranslation()
   const handleChangeLanguage = (lngCode: string) => {
      i18n.changeLanguage(lngCode)
   }
   return (
      <LanguageFormControl>
         <LanguageRadioGroup
            aria-labelledby="radio-buttons-group-language"
            name="radio-buttons-group-language"
            value={i18n.language}
         >
            {LANGUAGES.map((props) => (
               <LanguageListItem
                  {...props}
                  key={props.code}
                  onClick={() => handleChangeLanguage(props.code)}
               />
            ))}
         </LanguageRadioGroup>
      </LanguageFormControl>
   )
})

export default LanguageList
