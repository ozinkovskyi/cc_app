import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store'

import { useRef, useCallback, MutableRefObject } from 'react'

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

const useScrollToBottom = (): [
   MutableRefObject<HTMLElement | null>,
   () => void
] => {
   const ref = useRef<HTMLElement | null>(null)

   const scrollToBottom = useCallback(() => {
      if (ref.current) {
         ref.current.scrollTop = ref.current.scrollHeight
      }
   }, [])

   return [ref, scrollToBottom]
}

export default useScrollToBottom
