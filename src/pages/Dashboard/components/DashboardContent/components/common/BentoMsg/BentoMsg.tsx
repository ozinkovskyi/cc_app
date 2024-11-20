import { getShiftDate } from '../../../../../../../utils'
import { BentoMsgDate, BentoMsgWrapper } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

interface Props {
   content: string
   date: string
   style?: React.CSSProperties
}

const BentoMsg: React.FC<Props> = ({ content, date, style }) => {
   const shiftDate = getShiftDate(content.length)

   return (
      <BentoMsgWrapper style={style} shiftDate={shiftDate}>
         <Typography variant={'body1'}>{content}</Typography>
         <BentoMsgDate>{date}</BentoMsgDate>
      </BentoMsgWrapper>
   )
}

export default BentoMsg
