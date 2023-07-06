import { createTheme, Theme } from '@mui/material'
import { IPalette, ISize } from './models/ITheme'

const size: ISize = {
   xs: '480px',
   sm: '768px',
   md: '1024px',
   lg: '1260px',
   xl: '1440px',
   xxl: '1920px',
}

export const device = {
   xs: `(max-width: ${size.xs})`,
   sm: `(max-width: ${size.sm})`,
   md: `(max-width: ${size.md})`,
   lg: `(max-width: ${size.lg})`,
   xl: `(max-width: ${size.xl})`,
   xxl: `(max-width: ${size.xxl})`,
}

const palette: IPalette = {
   mode: 'dark',
   transparent: 'transparent',
   black: { primary: '#171717', secondary: '#202123' },
   gray: { primary: '#262626', secondary: '#656565' },
   white: { primary: '#FFFFFF', secondary: '#CCCACA' },
   lime: {
      primary: '#f1fc70',
      secondary: '#fae69e',
   },
   coral: {
      primary: '#E65447',
   },
   border: '#4d4d4f',
}

const typography = {
   fontFamily: 'Manrope, sans-serif',
   body1: {
      color: palette.white.secondary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '14px',
      fontStyle: 'normal',
      fontWeight: 400,
   },
   body2: {
      color: palette.gray.secondary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '14px',
      fontStyle: 'normal',
      fontWeight: 400,
   },
   h4: {
      color: palette.white.primary,
      fontFamily: 'Manrope, sans-serif',
      fontSize: '16px',
      fontStyle: 'normal',
      fontWeight: 700,
   },
}

const theme: Theme = createTheme({
   typography,
   palette,
})

export default theme
