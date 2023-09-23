import { LanguageFormControl, LanguageRadioGroup } from './styles'
import LanguageListItem from '../LanguageListItem'
import { LANGUAGES } from '../../../../constants'
import React from 'react'

const LanguageList = () => {
   return (
      <LanguageFormControl>
         <LanguageRadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            name="radio-buttons-group"
         >
            {LANGUAGES.map((props) => (
               <LanguageListItem {...props} key={props.code} />
            ))}
         </LanguageRadioGroup>
      </LanguageFormControl>
   )
}

export default LanguageList
