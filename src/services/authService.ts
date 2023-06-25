const ACCESS_TOKEN =
   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InZsYWRpc2xhdi5vemlua292c2t5aUBnbWFpbC5jb20iLCJpZCI6MTksImlzQWN0aXZhdGVkIjpmYWxzZSwiaWF0IjoxNjg3Njg4MzYwLCJleHAiOjE2ODc2OTAxNjB9.rfO8EGkJLRMMF644dp0DQVC78iYhsBAs9i9I2MWA7Ls'
const REFRESH_TOKEN = ''
const ID_TOKEN = 'dapple-id-token'

export const logout = () => {
   localStorage.removeItem(ACCESS_TOKEN)
   localStorage.removeItem(REFRESH_TOKEN)
}

export const isAuthenticated = () => getAccessToken() !== null

export const setAccessToken = (token: string) =>
   localStorage.setItem(ACCESS_TOKEN, token)

export const setIdToken = (token: string) =>
   localStorage.setItem(ID_TOKEN, token)

export const getIdToken = () => localStorage.getItem(ID_TOKEN)

export const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN)

export const setRefreshToken = (token: string) =>
   localStorage.setItem(REFRESH_TOKEN, token)

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN)

export const clearTokens = () => {
   localStorage.removeItem(ACCESS_TOKEN)
   localStorage.removeItem(REFRESH_TOKEN)
   localStorage.removeItem(ID_TOKEN)
}
