const ACCESS_TOKEN = ''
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
