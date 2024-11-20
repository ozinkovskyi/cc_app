import { Role } from '../../../../../../../models/storeModels/IMessage'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const BentoMsgWrapper = styled(Box)<{ shiftDate: boolean }>`
   display: flex;
   flex-direction: column;
   justify-content: center;
   flex: 0;
   border-radius: 18px;
   border: 1px solid #6f7aa5;
   position: relative;
   max-width: fit-content;
   word-wrap: break-word;
   padding: ${({ shiftDate }) =>
      shiftDate ? '6px 12px 20px 12px' : '6px 12px'};
`

export const BentoMsgDate = styled(Box)`
   position: absolute;
   top: calc(100% - 20px);
   text-align: center;
   color: ${({ theme }) => theme.palette.white.secondary};
   font-family: Manrope, sans-serif;
   font-size: 10px;
   font-style: normal;
   font-weight: 500;
   line-height: 150%;
   align-self: flex-end;
   padding: 0 0 6px 0;
`
