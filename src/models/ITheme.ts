export interface ISize {
   xs: string
   sm: string
   md: string
   lg: string
   xl: string
   xxl: string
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
   gray: IColor
   white: IColor
   lime: IColor
   coral: IColor
   border: string
}
