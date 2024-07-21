import { drumRollAnimation } from '../../../../../../components/common/styles/animation'
import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'

export const DashboardFooterColumnContainer = styled(Box)`
   user-select: none;
   white-space: pre-line;
   h3 {
      margin: 0 0 24px 0;
   }

   @media (max-width: 600px) {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0 0 40px 0;
   }
`

export const DashboardFooterLink = styled(Button)`
   display: flex;
   align-items: center;
   justify-content: start;
   transition: all 0.3s ease-in-out;
   overflow: hidden;
   text-transform: none;
   color: ${({ theme }) => theme.palette.white.secondary};
   padding: 0;
   border: none;
   margin: 0 0 16px 0;

   p {
      font-weight: 600;
   }

   &:hover {
      background-color: transparent;
      p {
         color: ${({ theme }) => theme.palette.white.primary};
         animation: ${drumRollAnimation} 0.5s
            cubic-bezier(0.55, 0.085, 0.68, 0.53) 1 forwards;
      }
   }

   &:disabled {
      color: ${({ theme }) => theme.palette.grey[500]};
      background-color: transparent;
      border: 1px solid ${({ theme }) => theme.palette.white.secondary};
      cursor: not-allowed;
   }

   @media (max-width: 600px) {
      justify-self: flex-start;
   }
`
