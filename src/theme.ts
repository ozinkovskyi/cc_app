import { createTheme } from '@mui/material'

const size = {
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

const palette = {
   mode: 'dark',
   transparent: 'transparent',
   black: { primary: '#000', secondary: '#202123' },
   gray: { primary: '#343541', secondary: '#40414f' },
   white: { primary: '#FFFFFF', secondary: '#c5c5d2' },
   lime: {
      primary: '#f1fc70',
      secondary: '#fae69e',
   },
   coral: {
      primary: '#E65447',
   },
   border: '#4d4d4f',
}

const theme = createTheme({
   // eslint-disable-next-line @typescript-eslint/ban-ts-comment
   // @ts-ignore
   palette,
})

export default theme
