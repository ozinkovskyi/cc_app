import { TypingIndicatorContainer } from './styles'
import { styled, keyframes } from '@mui/system'
import React from 'react'

const typing = keyframes`
  0% { transform: translateY(0px); opacity: 0; }
  25% { transform: translateY(-5px); opacity: 1; }
  50% { transform: translateY(0px); opacity: 0; }
  75% { transform: translateY(-5px); opacity: 1; }
  100% { transform: translateY(0px); opacity: 0; }
`

const Dot = styled('div')(({ theme }) => ({
   display: 'inline-block',
   backgroundColor: theme.palette.white.primary,
   borderRadius: '50%',
   width: 6,
   height: 6,
   marginRight: 2,
   animation: `${typing} 1.5s infinite`,
}))

export type TypeIndicator = 'variant1' | 'variant2'
interface TypingIndicatorProps {
   type: TypeIndicator
}
const TypingIndicator: React.FC<TypingIndicatorProps> = ({ type }) => {
   return (
      <TypingIndicatorContainer type={type}>
         <Dot style={{ animationDelay: '0ms' }} />
         <Dot style={{ animationDelay: '300ms' }} />
         <Dot style={{ animationDelay: '600ms' }} />
      </TypingIndicatorContainer>
   )
}

export default TypingIndicator
