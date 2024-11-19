import bg_1 from '../../../../assets/img/image_bg_1.png'
import bg_2 from '../../../../assets/img/img_bg_2.png'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardContentContainer = styled(Box)`
   box-sizing: border-box;
   user-select: none;
   position: relative;

   &::before {
      content: '';
      position: absolute;
      top: -310px;
      left: -122px;
      right: 0;
      bottom: 0;
      background-image: url(${bg_1});
      background-size: 100%;
      background-repeat: no-repeat;
      width: calc(100% + 244px);
      z-index: 1;
   }

   &::after {
      content: '';
      position: absolute;
      top: calc(100% - 1650px);
      bottom: 0;
      left: -122px;
      right: 0;
      background-image: url(${bg_2});
      background-size: 100%;
      background-repeat: no-repeat;
      width: calc(100% + 244px);
      z-index: 1;
   }
`
