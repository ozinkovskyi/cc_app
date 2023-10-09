import { Breakpoint } from '@mui/system'

export type Device = {
   [key in Breakpoint]: {
      max: string
      min: string
   }
}
export interface ISize {
   xs: string
   sm: string
   md: string
   lg: string
   xl: string
}

export interface IColor {
   primary: string
   secondary?: string
}

type mode = 'dark' | 'light'
export interface IPalette {
   mode: mode
   transparent: string
   black: IColor
   purple: IColor
   gray: IColor
   white: IColor
   blue: IColor
   coral: IColor
   lime: IColor
   red: IColor
   line: string
   modal: object
   main: object
   dashboard: object
}
