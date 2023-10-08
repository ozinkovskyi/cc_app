import { Device, IPalette, ISize } from './models/ITheme'
import { createTheme, Theme } from '@mui/material'

const size: ISize = {
   xs: '480px',
   sm: '768px',
   md: '1024px',
   lg: '1260px',
   xl: '1440px',
}
const sizeMin: ISize = {
   xs: '481px',
   sm: '769px',
   md: '1025px',
   lg: '1261px',
   xl: '1441px',
}

export const device: Device = {
   xs: {
      max: `(max-width: ${size.xs})`,
      min: `(min-width: ${sizeMin.xs})`,
   },
   sm: {
      max: `(max-width: ${size.sm})`,
      min: `(min-width: ${sizeMin.sm} )`,
   },
   md: {
      max: `(max-width: ${size.md})`,
      min: `(min-width: ${sizeMin.md} )`,
   },
   lg: {
      max: `(max-width: ${size.lg})`,
      min: `(min-width: ${sizeMin.lg})`,
   },
   xl: {
      max: `(max-width: ${size.xl})`,
      min: `(min-width: ${sizeMin.xl})`,
   },
}

const palette: IPalette = {
   mode: 'dark',
   transparent: 'transparent',
   black: { primary: '#121212', secondary: '#222222' },
   gray: { primary: '#302F2F', secondary: '#363636' },
   white: { primary: '#FFFFFF', secondary: '#A8A8A8' },
   purple: {
      primary: '#63455D',
   },
   blue: {
      primary: '#2E2D88',
   },
   lime: {
      primary: '#FFFF00',
      secondary: '#fae69e',
   },
   coral: {
      primary: '#E65447',
   },
   red: {
      primary: '#e82e29',
   },
   border: '#4d4d4f',
   line: 'linear-gradient(90deg, rgba(52, 52, 52, 0.22) 0%, rgba(69, 67, 67, 0.9) 30.73%, rgba(69, 67, 67, 0.9) 67.19%, rgba(52, 52, 52, 0.22) 95.83%)',
   modal: {
      background: '#222222CC',
      hover: 'rgba(51, 37, 37, 0.8)',
   },
   main: {
      background: 'linear-gradient(180deg, #121212 17.19%, #2d1f2a 100%)',
   },
}

const typography = {
   fontFamily: 'Manrope, sans-serif',
   body1: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '15px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '130%',
   },
   body2: {
      color: palette.white.secondary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '15px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '130%',
   },
   subtitle1: {
      color: palette.white.secondary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '15px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '130%',
   },
   subtitle2: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '15px',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: '130%',
   },
   h1: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '28px',
      fontStyle: 'normal',
      fontWeight: 600,
      lineHeight: '120%',
   },
   h2: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '20px',
      fontStyle: 'normal',
      fontWeight: 600,
      lineHeight: '130%',
   },
   h3: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '18px',
      fontStyle: 'normal',
      fontWeight: 600,
      lineHeight: '130%',
   },
   h4: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '16px',
      fontStyle: 'normal',
      fontWeight: 600,
      lineHeight: '130%',
   },
   button: {
      color: palette.white.primary,
      fontWeight: 600,
      fontFamily: 'Manrope, sans-serif',
   },
}

const theme: Theme = createTheme({
   typography,
   palette,
})

export default theme
